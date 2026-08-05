export const theory = [
  {
    title: "Basic Inequality Symbols",
    content: `Inequality reasoning questions test whether a **conclusion logically follows** from one or more given **statements** that relate elements (usually letters like A, B, C) using inequality symbols.

**The five basic symbols and their meanings:**
- **>** — "greater than" (strictly larger)
- **<** — "less than" (strictly smaller)
- **≥** — "greater than or equal to" (larger OR equal — at least as large)
- **≤** — "less than or equal to" (smaller OR equal — at most as large)
- **=** — "equal to"

**Key distinction:** > and < are **strict** (no equality allowed). ≥ and ≤ are **weak/inclusive** (equality is allowed as one of the possibilities).

**Reading direction matters:** "A > B" means A is bigger. "B < A" means the exact same thing, just written from B's side. Always read the statement in the order given — do not flip symbols carelessly.

**Exam tip:** Before solving anything, rewrite every statement with a consistent left-to-right reading so you don't accidentally reverse a relation while combining chains.`
  },
  {
    title: "Coded Inequalities — Decoding Symbols",
    content: `In "coded inequality" questions, the standard symbols (>, <, ≥, ≤, =) are replaced by **arbitrary symbols or letters** (like @, #, $, %, δ, β, or even letters P, Q, R). A legend is always given, e.g.:

"If '@' means '>', '#' means '<', '$' means '≥', '%' means '≤', and '&' means '=' "

**Method:**
1. Write down the legend clearly — make a mini decode table.
2. Rewrite the entire coded statement using the REAL symbols before doing any reasoning.
3. Solve exactly as you would a normal (uncoded) inequality chain.

**Example:** If '@' = '>' and '#' = '<', then "P @ Q # R" decodes to **P > Q < R**.

**Exam tip:** Never try to reason directly in the coded symbols — always translate first. Rushing this step is the single biggest source of careless errors in coded inequality sets. In "double-coded" questions, letters stand for symbol-codes which themselves stand for real symbols — decode in two clear passes, outer code first or inner code first, whichever the question defines.`
  },
  {
    title: "Direct Inequality Chains (Transitivity)",
    content: `When all relations in a chain point in the **same direction**, the relationship between the first and last element can be determined directly. This is called the **transitive property**.

**Example:** A > B > C  ⟹  A > C  (definitely true)
**Example:** A < B < C  ⟹  A < C  (definitely true)
**Example:** A ≥ B ≥ C  ⟹  A ≥ C  (definitely true, but NOT necessarily A > C)

**Rule:** If every step in the chain is > or ≥ (all pointing the same way), the overall relation between the endpoints exists and is:
- **Strict (>)** if at least ONE step in the chain is strict (>)
- **Weak (≥)** only if EVERY step in the chain is weak (≥ or =)

**Exam tip:** Think of ≥ as "at least as strong as >." A single strict > anywhere in an otherwise-≥ chain is enough to make the final conclusion strict.`
  },
  {
    title: "Reverse and Combined Chains",
    content: `Chains are not always written in one increasing or decreasing direction — statements can be given for different pairs and must be combined.

**Example:** A > B, C < B  ⟹  This means B < A and B > C, so we can write: C < B < A ⟹ **A > C**

**Method for combining separate statements:**
1. Find the **common element** shared between the two statements (here, B).
2. Rewrite both statements so the common element sits in the middle, in a consistent direction.
3. Chain them together and apply transitivity.

**Example (three statements):** P > Q, Q ≥ R, R = S ⟹ P > Q ≥ R = S ⟹ **P > S** (strict, because of the initial ">").

**Exam tip:** When statements are given in a jumbled, non-chain order, always identify the common (repeated) letters first — they are the "pivot points" that let you link separate statements into one chain.`
  },
  {
    title: "Either-Or Conclusions and Complementary Pairs",
    content: `Two conclusions form a **complementary pair** when, together, they cover EVERY possible case between two elements — so that **exactly one of them must be true**, even if we don't know which.

**The only two valid complementary pairs:**
- **">" and "≤"** — together cover: greater (>), or less-than-or-equal (≤, which itself covers < and =). Every possibility is covered.
- **"<" and "≥"** — together cover: less (<), or greater-than-or-equal (≥, which covers > and =). Every possibility is covered.

**"Either follows" applies ONLY when BOTH of these are true:**
1. The relationship between the two elements **cannot be determined** from the chain (it is indeterminate/mixed-direction).
2. The two given conclusions form one of the complementary pairs above.

**Common trap:** "≥" and "≤" are NOT a complementary pair — they overlap only at "=" and leave no guarantee either way when the relation is indeterminate. When you see ≥ and ≤ paired together with an indeterminate chain, the answer is usually **"Neither follows,"** not "Either."

**Exam tip:** Memorize: Either-or = (> , ≤) or (< , ≥) ONLY, and only when the actual relation is unknown.`
  },
  {
    title: "Complementary Pairs vs. Determinate Relations",
    content: `A subtle trap: even if two conclusions LOOK like a complementary pair (e.g., "A > C" and "A ≤ C"), the answer is NOT automatically "Either follows."

**Rule:** First always check whether the actual relationship between the two elements IS determinate from the chain.
- If it **IS determinate** (say, the chain proves A > C for certain), then only the conclusion matching that determinate relation follows — here, "Only conclusion I (A > C) follows." The fact that the pair looks complementary is irrelevant once the true relation is known.
- Only if the chain is genuinely **indeterminate** (mixed directions, like A > B < C) does the complementary-pair rule kick in, giving "Either follows."

**Example (trap):** A > B > C. Conclusions: I. A > C, II. A ≤ C.
Even though I and II are a complementary pair, the chain clearly proves A > C (determinate) — so the answer is **"Only conclusion I follows,"** NOT "Either follows."

**Exam tip:** Always determine the actual relationship FIRST. Only fall back on the complementary-pair "either" rule when you are genuinely stuck (indeterminate chain).`
  },
  {
    title: "Definite vs. Indefinite (Cannot Be Determined) Conclusions",
    content: `A conclusion is **definite** only when it is guaranteed true in EVERY possible scenario consistent with the given statements.

**Chains break down (become indeterminate) when directions conflict**, e.g.: A > B < C. Here:
- A could be greater than, less than, or equal to C — all three are possible depending on actual values.
- So NEITHER "A > C" nor "A < C" nor "A = C" can be said to definitely follow.

**Quick test:** Try to construct actual numbers that satisfy the statements but make the conclusion FALSE. If you can, the conclusion does not follow.
Example: A > B < C. Try A=10, B=1, C=100 (A<C). Try A=10, B=1, C=5 (A>C). Try A=10,B=1,C=10 (A=C). All three are possible ⟹ indeterminate.

**Exam tip:** Whenever a chain changes direction (from > /≥ to < /≤, or vice versa) at any point along the path between the two elements you're checking, treat that specific pair's relationship as indeterminate — UNLESS an "=" bridges the two directions in a way that still pins down a value (see the "=" rule in Direct Chains).`
  },
  {
    title: "Priority of Relations: How '=' and Strictness Interact",
    content: `The symbol **"="** never breaks a chain's direction — it can be freely inserted into either an increasing or decreasing chain without changing whether the chain is "determinate."

**Example:** A > B = C > D ⟹ still one consistent decreasing chain ⟹ A > D (strict, since a genuine ">" exists elsewhere in the chain).

**Rule for the final symbol between endpoints:**
- If the whole path is consistently decreasing (only >, ≥, = used) or consistently increasing (only <, ≤, = used), a definite relation exists.
- That relation is **strict** if ANY step was strict (> or <).
- That relation is **weak** (≥ or ≤) ONLY if every single step was weak (≥, ≤, or =) — i.e., no strict step anywhere.
- If the path uses BOTH increasing and decreasing steps (ignoring "="), the relation between the endpoints is **indeterminate**.

**Exam tip:** Scan a chain for the "weakest link" only in the sense of strict-vs-weak, not for the presence of "=" — "=" is always compatible with both directions.`
  },
  {
    title: "Common Traps and Mistakes",
    content: `**Trap 1 — Reversing a relation incorrectly:** "C < B" is the same as "B > C," not "B < C." Always convert to a single consistent direction before chaining.

**Trap 2 — Assuming ≥ conclusions always follow whenever > is known:** True — if A > C is definitely known, then A ≥ C is ALSO definitely true (since > satisfies ≥). Many students mistakenly mark only the "exact" symbol as following and miss that the weaker (≥/≤) conclusion is also automatically true. This is why "Both follow" is a common correct answer when the derived relation is strict.

**Trap 3 — Assuming ≥ and ≤ conclusions form an "either" pair:** They do not (see complementary pairs above). Overlap at "=" breaks the "exactly one must be true" requirement — actually neither is guaranteed when the chain is indeterminate.

**Trap 4 — Ignoring "=" and treating it like a "break" in the chain:** "=" never breaks a monotonic chain; only an actual direction change (> to < or vice versa) does.

**Trap 5 — Solving in coded symbols without decoding first:** Always translate coded symbols to real ones before reasoning, especially under time pressure.

**Exam tip:** Slow down on the FIRST read of the statement — almost all errors in this topic come from misreading a symbol or its direction, not from the logic itself, which is quite mechanical once set up correctly.`
  },
  {
    title: "'Neither Follows' and 'Both Follow' — Strategy Table",
    content: `Once you have determined the actual relationship (or lack of one) between the two elements in question, use this quick-reference guide (Derived relation → Conclusions given → Result):

- Derived **strict >**; Conclusions ">" and "≥" → **Both follow** (strict always satisfies the weaker claim too)
- Derived **strict >**; Conclusions ">" and "<" → **Only I follows**
- Derived **weak ≥** (no strict link anywhere); Conclusions ">" and "≥" → **Only II follows**
- Derived **weak ≥** (no strict link anywhere); Conclusions "≥" and "=" → **Only I follows**
- Derived **= (equal)**; Conclusions "≥" and "≤" → **Both follow**
- **Indeterminate**; Conclusions ">" and "≤" → **Either follows** (valid complementary pair)
- **Indeterminate**; Conclusions "≥" and "≤" → **Neither follows** (NOT a complementary pair)
- **Indeterminate**; Conclusions ">" and "<" → **Neither follows**

**General procedure for every question:**
1. Decode any coded symbols.
2. Combine the statement(s) into a single path between the two elements named in each conclusion.
3. Determine if the path is monotonic (all same direction) — if yes, find whether it's strict or weak.
4. Check each conclusion against the derived relation using the table above.
5. If neither follows individually, check whether they form a genuine complementary pair for "Either follows."

**Exam tip:** This 5-step procedure works for every inequality reasoning question, no matter how many elements or statements are involved — six-element chains and two-statement combination questions use exactly the same logic, just with more steps.`
  }
];

export const formulas = [
  { name: "Transitivity (strict)", formula: "A > B > C  ⟹  A > C", note: "Chain of strict relations gives a strict result" },
  { name: "Transitivity (weak)", formula: "A ≥ B ≥ C  ⟹  A ≥ C", note: "Chain of weak relations gives a weak result — NOT A > C" },
  { name: "Mixed strict + weak", formula: "A ≥ B > C  ⟹  A > C", note: "One strict link anywhere makes the whole chain strict" },
  { name: "Mixed weak + strict", formula: "A > B ≥ C  ⟹  A > C", note: "Same rule regardless of WHERE the strict link occurs" },
  { name: "Equality passthrough", formula: "A > B = C  ⟹  A > C", note: "'=' never breaks a monotonic chain" },
  { name: "Direction conflict", formula: "A > B < C  ⟹  A ? C (cannot be determined)", note: "A could be >, <, or = C — all are possible" },
  { name: "Strict implies weak", formula: "If A > C is true, then A ≥ C is also true", note: "Basis for many 'Both conclusions follow' answers" },
  { name: "Complementary pair 1", formula: "Exactly one of (A > C) or (A ≤ C) is always true", note: "Valid 'either-or' pair" },
  { name: "Complementary pair 2", formula: "Exactly one of (A < C) or (A ≥ C) is always true", note: "Valid 'either-or' pair" },
  { name: "Invalid either-or pair", formula: "(A ≥ C) and (A ≤ C) are NOT complementary", note: "Both can be true together only when A = C; if indeterminate, answer is usually 'Neither'" },
  { name: "Either-or condition", formula: "Either follows ⟺ relation is indeterminate AND conclusions are a complementary pair", note: "Both conditions are required — check determinacy first" },
  { name: "Reversal rule", formula: "A > B  ⟺  B < A", note: "Same fact, different reading direction — never changes meaning" },
  { name: "Reversal rule (weak)", formula: "A ≥ B  ⟺  B ≤ A", note: "Applies identically to weak relations" },
  { name: "Combining via common element", formula: "A > B, B ≥ C ⟹ A > B ≥ C ⟹ A > C", note: "Find the shared letter to link two separate statements" },
  { name: "Reverse-order conclusion", formula: "If A > C is proven, then C < A follows too", note: "Same relation, just read from the other side" },
  { name: "Quick decode table", formula: "@→>  #→<  $→≥  %→≤  &→=", note: "A common (example) coded-symbol legend — ALWAYS use the legend given in the actual question" },
  { name: "Double coding", formula: "Letter-code → symbol-code → real symbol", note: "Decode in two clear steps; don't skip the middle layer" },
  { name: "Multi-statement chains", formula: "Statement I + Statement II (shared element) = one combined chain", note: "Treat separate statements as edges of a graph; walk the unique path between the elements in the conclusion" },
  { name: "n-conclusion evaluation", formula: "Check each of I, II, III independently against the derived chain", note: "Used in 'which of the following conclusions follow' (3+ conclusion) questions" },
  { name: "Negated conclusion equivalence", formula: "\"Not (A ≤ C)\" is logically identical to \"A > C\"", note: "Common negation trap — rewrite negated conclusions in positive form first" },
];

export const sampleQuestions = [
  {
    id: 1,
    difficulty: "Easy",
    question: "Statements: A > B > C. Conclusions: I. A > C  II. A ≤ C. Which follows?",
    solution: `Chain: A > B > C. Both links are strict ">", so the endpoints are directly comparable.

Since every step is strict, the combined relation is strict: **A > C**.

Check each conclusion:
I. A > C — matches the derived relation exactly. **TRUE, follows.**
II. A ≤ C — trueSet of ≤ is {<, =}; the derived relation is strictly ">", which is NOT in {<, =}. **FALSE, does not follow.**

Even though I and II look like a complementary pair, the relation here is fully determinate (not indeterminate), so the "either" rule does NOT apply — only the conclusion matching the actual relation follows.

**Answer: Only conclusion I follows.**`,
    answer: "Only conclusion I follows"
  },
  {
    id: 2,
    difficulty: "Easy",
    question: "Statements: P ≥ Q ≥ R. Conclusions: I. P > R  II. P ≥ R. Which follows?",
    solution: `Chain: P ≥ Q ≥ R. Both links are weak "≥" — there is NO strict ">" anywhere in the chain.

Since every step is weak, the combined relation is weak: **P ≥ R** (P could be equal to R, or greater — we cannot be sure which).

Check each conclusion:
I. P > R — this claims a STRICT relation, but we only know a WEAK one. **FALSE, does not follow** (P could equal R).
II. P ≥ R — matches the derived relation exactly. **TRUE, follows.**

**Answer: Only conclusion II follows.**`,
    answer: "Only conclusion II follows"
  },
  {
    id: 3,
    difficulty: "Medium",
    question: "Statements: M > N < O. Conclusions: I. M > O  II. M ≤ O. Which follows?",
    solution: `Chain: M > N < O. The first link is ">" (M is bigger than N — a "decreasing" step reading left to right), but the second link is "<" (N is smaller than O — an "increasing" step). The direction has REVERSED at N.

This means the relationship between M and O cannot be pinned down:
- If M=10, N=1, O=2 → M > O
- If M=10, N=1, O=20 → M < O
- If M=10, N=1, O=10 → M = O

All three cases satisfy "M > N < O", so the true relation between M and O is **indeterminate**.

Now check whether I and II form a valid complementary pair:
I. M > O and II. M ≤ O — trueSet(>) = {>}, trueSet(≤) = {<, =}. Together they cover {>, <, =} — ALL possible cases. This IS a valid complementary pair.

Since the relation is indeterminate AND the conclusions are complementary, **exactly one of them must be true, though we don't know which.**

**Answer: Either conclusion I or II follows.**`,
    answer: "Either conclusion I or II follows"
  },
  {
    id: 4,
    difficulty: "Medium",
    question: "Statements: X > Y < Z. Conclusions: I. X ≥ Z  II. X ≤ Z. Which follows?",
    solution: `Chain: X > Y < Z — direction reverses at Y, so as in the previous example, the relation between X and Z is **indeterminate** (X could be >, <, or = Z).

Now check I and II for the complementary-pair rule:
I. X ≥ Z → trueSet = {>, =}
II. X ≤ Z → trueSet = {<, =}
Union = {>, =, <} → this DOES cover all cases, so at first glance it looks like "Either follows."

But check individually first: does I alone follow? trueSet(≥) = {>, =} — is this a superset of the full indeterminate set {>, =, <}? No (missing "<"). So I alone does not follow. Does II alone follow? trueSet(≤) = {<, =} — also not a superset of {>, =, <} (missing ">"). So II alone does not follow either.

Since neither follows alone, check the union: {>, =} ∪ {<, =} = {>, =, <} — this DOES cover the full indeterminate set.

**Answer: Either conclusion I or II follows.**

**Note:** ≥ and ≤ can occasionally still combine to "either" if their union happens to cover the full set — but this is NOT guaranteed the way (>, ≤) or (<, ≥) pairs are. Always compute the union explicitly rather than assuming.`,
    answer: "Either conclusion I or II follows"
  },
  {
    id: 5,
    difficulty: "Hard",
    question: "Statements: A > B ≥ C > D ≥ E. Conclusions: I. A > E  II. B > E  III. A ≥ D. Which conclusions follow?",
    solution: `Chain: A > B ≥ C > D ≥ E. All four links point the same direction (decreasing), so every pair of elements along this chain has a determinate relation.

**Conclusion I: A > E.** Path A→B→C→D→E uses links [ >, ≥, >, ≥ ]. At least one strict ">" is present (in fact two), so the combined relation is strict: A > E. **TRUE, follows.**

**Conclusion II: B > E.** Path B→C→D→E uses links [ ≥, >, ≥ ]. The middle link is strict ">", so combined relation is strict: B > E. **TRUE, follows.**

**Conclusion III: A ≥ D.** Path A→B→C→D uses links [ >, ≥, > ]. At least one strict link is present, so combined relation is actually strict (A > D), which certainly satisfies the weaker claim "A ≥ D" too (since > implies ≥). **TRUE, follows.**

**Answer: All three conclusions (I, II, and III) follow.**`,
    answer: "All three conclusions follow"
  },
  {
    id: 6,
    difficulty: "Hard",
    question: "If '@' means '≥', '#' means '>', '$' means '<', and '%' means '=', decode and solve: P @ Q # R $ S % T. Conclusions: I. P > T  II. P ≥ S. Which follows?",
    solution: `First, decode the statement using the legend: @→≥, #→>, $→<, %→=.

P @ Q # R $ S % T  becomes  **P ≥ Q > R < S = T**

Now identify the direction of each link: ≥ (decreasing), > (decreasing), < (increasing), = (neutral). Between R and S there is a genuine direction reversal (the chain goes from decreasing, P≥Q>R, to increasing, R<S=T).

**Conclusion I: P > T.** The path from P to T passes through the R↔S reversal, so this relation is **indeterminate**. "P > T" alone does not follow.

**Conclusion II: P ≥ S.** The path from P to S also passes through the same reversal (P≥Q>R<S), so this too is **indeterminate**. "P ≥ S" does not follow.

Since neither individual conclusion follows, check whether they form a complementary pair: trueSet(>) = {>}, trueSet(≥) = {>, =}. Union = {>, =} — this does NOT cover "<", so it is not a full complementary pair either.

**Answer: Neither conclusion follows.**`,
    answer: "Neither conclusion follows"
  },
  {
    id: 7,
    difficulty: "Very Hard",
    question: "Statement I: J ≥ K > L. Statement II: L ≥ M > N. Conclusions: I. J > N  II. J ≥ N. Which follows?",
    solution: `These are two separate statements sharing the common element **L** — combine them by linking at L.

Statement I: J ≥ K > L
Statement II: L ≥ M > N

Combined chain: **J ≥ K > L ≥ M > N**

All five... (four) links point the same direction (decreasing): ≥, >, ≥, >. At least one strict ">" is present (in fact, two), so the combined relation between J and N is strict.

**J > N** is the derived relation.

Check conclusions:
I. J > N — matches exactly. **TRUE, follows.**
II. J ≥ N — a strict relation automatically satisfies a weaker "≥" claim too (> implies ≥). **TRUE, follows.**

**Answer: Both conclusions follow.**

**Key technique:** Whenever two statements share a common letter, that letter is the "bridge" — rewrite both statements so the shared letter sits in the middle, then treat it as one long chain.`,
    answer: "Both conclusions follow"
  },
  {
    id: 8,
    difficulty: "Very Hard",
    question: "Statements: U ≥ V ≥ W ≥ X ≥ Y ≥ Z (every link is exactly '≥', none is strict). Conclusions: I. U > Z  II. U ≥ Z. Which follows?",
    solution: `Chain: U ≥ V ≥ W ≥ X ≥ Y ≥ Z. Every single link is the WEAK symbol "≥" — there is no strict ">" anywhere in the entire five-link chain.

Since all links are weak, the combined relation must also be weak: **U ≥ Z** (U could be strictly greater than Z, or all six values could be exactly equal — both are consistent with the given statement).

Check conclusions:
I. U > Z — this demands strictness, which is NOT guaranteed (all values could be equal). **FALSE, does not follow.**
II. U ≥ Z — exactly matches the derived (weak) relation. **TRUE, follows.**

**Answer: Only conclusion II follows.**

**Common mistake:** Many students assume a long chain of many elements must eventually "become" strict. This is false — strictness depends ONLY on whether at least one individual link in the chain is a strict symbol, never on the number of elements or links.`,
    answer: "Only conclusion II follows"
  },
  {
    id: 9,
    difficulty: "Very Hard",
    question: "Among the salaries of six employees P, Q, R, S, T and U, it is given that P > Q ≥ R > S ≥ T > U. Conclusions: I. P > U  II. Q ≥ U  III. R > U. Which conclusions follow?",
    solution: `Rewrite the passage as a chain: **P > Q ≥ R > S ≥ T > U**

**Conclusion I: P > U.** Path P→Q→R→S→T→U uses links [>, ≥, >, ≥, >]. Multiple strict links are present, so combined relation is strict: **P > U**. **TRUE, follows.**

**Conclusion II: Q ≥ U.** Path Q→R→S→T→U uses links [≥, >, ≥, >]. At least one strict link present, so actually Q > U (strict), which certainly satisfies the weaker "Q ≥ U" too. **TRUE, follows.**

**Conclusion III: R > U.** Path R→S→T→U uses links [>, ≥, >]. Strict links present, so R > U is strict. **TRUE, follows.**

**Answer: All three conclusions follow.**

**Exam tip:** In "paragraph" style inequality questions, the first job is always to extract the clean symbolic chain from the sentence before doing any analysis — once extracted, the method is identical to a normal statement-based question.`,
    answer: "All three conclusions follow"
  }
];

export const easyMcqQuestions = [
  {
    "id": 1,
    "difficulty": "Easy",
    "question": "Statements: A > B > C\nConclusions:\nI. A > C\nII. A < C",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): A > B > C\nDerived relation between A and C: A > C.\nConclusion I (A > C): TRUE — it follows.\nConclusion II (A < C): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 2,
    "difficulty": "Easy",
    "question": "Statements: B < C < D\nConclusions:\nI. B < D\nII. B ≥ D",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): B < C < D\nDerived relation between B and D: B < D.\nConclusion I (B < D): TRUE — it follows.\nConclusion II (B ≥ D): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 3,
    "difficulty": "Easy",
    "question": "Statements: C > D = E\nConclusions:\nI. C > E\nII. C = E",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): C > D = E\nDerived relation between C and E: C > E.\nConclusion I (C > E): TRUE — it follows.\nConclusion II (C = E): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 4,
    "difficulty": "Easy",
    "question": "Statements: D ≥ E > F\nConclusions:\nI. D > F\nII. D ≤ F",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): D ≥ E > F\nDerived relation between D and F: D > F.\nConclusion I (D > F): TRUE — it follows.\nConclusion II (D ≤ F): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 5,
    "difficulty": "Easy",
    "question": "Statements: E > F ≥ G\nConclusions:\nI. E > G\nII. E = G",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): E > F ≥ G\nDerived relation between E and G: E > G.\nConclusion I (E > G): TRUE — it follows.\nConclusion II (E = G): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 6,
    "difficulty": "Easy",
    "question": "Statements: F ≥ G ≥ H\nConclusions:\nI. F ≥ H\nII. F < H",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): F ≥ G ≥ H\nDerived relation between F and H: F ≥ H.\nConclusion I (F ≥ H): TRUE — it follows.\nConclusion II (F < H): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 7,
    "difficulty": "Easy",
    "question": "Statements: G > H < J\nConclusions:\nI. G > J\nII. G < J",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Statement(s): G > H < J\nDerived relation between G and J: G ? (cannot be determined) J.\nConclusion I (G > J): not definitely true — does not follow.\nConclusion II (G < J): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 8,
    "difficulty": "Easy",
    "question": "Statements: H = J > K\nConclusions:\nI. H > K\nII. H ≥ K",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): H = J > K\nDerived relation between H and K: H > K.\nConclusion I (H > K): TRUE — it follows.\nConclusion II (H ≥ K): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 9,
    "difficulty": "Easy",
    "question": "Statements: J > K < L\nConclusions:\nI. J > L\nII. J ≤ L",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 2,
    "explanation": "Statement(s): J > K < L\nDerived relation between J and L: J ? (cannot be determined) L.\nConclusion I (J > L): not definitely true — does not follow.\nConclusion II (J ≤ L): not definitely true — does not follow.\nResult: Either I or II follows."
  },
  {
    "id": 10,
    "difficulty": "Easy",
    "question": "Statements: K < L > M\nConclusions:\nI. K < M\nII. K > M",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Statement(s): K < L > M\nDerived relation between K and M: K ? (cannot be determined) M.\nConclusion I (K < M): not definitely true — does not follow.\nConclusion II (K > M): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 11,
    "difficulty": "Easy",
    "question": "Statements: L ≥ M = N\nConclusions:\nI. L ≥ N\nII. L < N",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): L ≥ M = N\nDerived relation between L and N: L ≥ N.\nConclusion I (L ≥ N): TRUE — it follows.\nConclusion II (L < N): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 12,
    "difficulty": "Easy",
    "question": "If '@' means '>' and '#' means '<', and given: M @ N # P\nConclusions:\nI. M > N\nII. M < P",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): M @ N # P\n(@ means '>' and # means '<')\nDerived relation between M and N: M > N.\nConclusion I (M > N): TRUE — it follows.\nDerived relation between M and P: M ? (cannot be determined) P.\nConclusion II (M < P): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 13,
    "difficulty": "Easy",
    "question": "If '$' means '≥' and '%' means '≤', and given: N $ P % Q\nConclusions:\nI. N ≥ P\nII. N ≤ Q",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): N $ P % Q\nDerived relation between N and P: N ≥ P.\nConclusion I (N ≥ P): TRUE — it follows.\nDerived relation between N and Q: N ? (cannot be determined) Q.\nConclusion II (N ≤ Q): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 14,
    "difficulty": "Easy",
    "question": "Statements: P > Q > R\nConclusions:\nI. P > R\nII. R < P",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): P > Q > R\nDerived relation between P and R: P > R.\nConclusion I (P > R): TRUE — it follows.\nDerived relation between R and P: R < P.\nConclusion II (R < P): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 15,
    "difficulty": "Easy",
    "question": "Statements: Q < R > S\nConclusions:\nI. Q > S\nII. Q < S",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Statement(s): Q < R > S\nDerived relation between Q and S: Q ? (cannot be determined) S.\nConclusion I (Q > S): not definitely true — does not follow.\nConclusion II (Q < S): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 16,
    "difficulty": "Easy",
    "question": "Statements: R > S < T\nConclusions:\nI. R = T\nII. R ≥ T",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Statement(s): R > S < T\nDerived relation between R and T: R ? (cannot be determined) T.\nConclusion I (R = T): not definitely true — does not follow.\nConclusion II (R ≥ T): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 17,
    "difficulty": "Easy",
    "question": "Statements: S > T > U\nConclusions:\nI. S > U\nII. S < U",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): S > T > U\nDerived relation between S and U: S > U.\nConclusion I (S > U): TRUE — it follows.\nConclusion II (S < U): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 18,
    "difficulty": "Easy",
    "question": "Statements: T < U < V\nConclusions:\nI. T > V\nII. T < V",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 1,
    "explanation": "Statement(s): T < U < V\nDerived relation between T and V: T < V.\nConclusion I (T > V): not definitely true — does not follow.\nConclusion II (T < V): TRUE — it follows.\nResult: Only conclusion II follows."
  },
  {
    "id": 19,
    "difficulty": "Easy",
    "question": "Statements: U = V > W\nConclusions:\nI. U > W\nII. U ≥ W",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): U = V > W\nDerived relation between U and W: U > W.\nConclusion I (U > W): TRUE — it follows.\nConclusion II (U ≥ W): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 20,
    "difficulty": "Easy",
    "question": "Statements: V > W < X\nConclusions:\nI. V > X\nII. V ≤ X",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 2,
    "explanation": "Statement(s): V > W < X\nDerived relation between V and X: V ? (cannot be determined) X.\nConclusion I (V > X): not definitely true — does not follow.\nConclusion II (V ≤ X): not definitely true — does not follow.\nResult: Either I or II follows."
  },
  {
    "id": 21,
    "difficulty": "Medium",
    "question": "Statements: A > B > C > D\nConclusions:\nI. A > D\nII. A ≥ D",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): A > B > C > D\nDerived relation between A and D: A > D.\nConclusion I (A > D): TRUE — it follows.\nConclusion II (A ≥ D): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 22,
    "difficulty": "Medium",
    "question": "Statements: E ≥ F > G > H\nConclusions:\nI. E ≥ H\nII. E < H",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): E ≥ F > G > H\nDerived relation between E and H: E > H.\nConclusion I (E ≥ H): TRUE — it follows.\nConclusion II (E < H): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 23,
    "difficulty": "Medium",
    "question": "Statements: J > K ≥ L > M\nConclusions:\nI. J > M\nII. M < J",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): J > K ≥ L > M\nDerived relation between J and M: J > M.\nConclusion I (J > M): TRUE — it follows.\nDerived relation between M and J: M < J.\nConclusion II (M < J): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 24,
    "difficulty": "Medium",
    "question": "Statements: N > P > Q ≥ R\nConclusions:\nI. N ≥ R\nII. R ≤ N",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): N > P > Q ≥ R\nDerived relation between N and R: N > R.\nConclusion I (N ≥ R): TRUE — it follows.\nDerived relation between R and N: R < N.\nConclusion II (R ≤ N): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 25,
    "difficulty": "Medium",
    "question": "Statements: S ≥ T ≥ U > V\nConclusions:\nI. S > V\nII. S ≥ V",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): S ≥ T ≥ U > V\nDerived relation between S and V: S > V.\nConclusion I (S > V): TRUE — it follows.\nConclusion II (S ≥ V): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 26,
    "difficulty": "Medium",
    "question": "Statements: W ≥ X > Y ≥ Z\nConclusions:\nI. W ≥ Z\nII. W < Z",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): W ≥ X > Y ≥ Z\nDerived relation between W and Z: W > Z.\nConclusion I (W ≥ Z): TRUE — it follows.\nConclusion II (W < Z): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 27,
    "difficulty": "Medium",
    "question": "Statements: A > B ≥ C ≥ D\nConclusions:\nI. A > D\nII. D < A",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): A > B ≥ C ≥ D\nDerived relation between A and D: A > D.\nConclusion I (A > D): TRUE — it follows.\nDerived relation between D and A: D < A.\nConclusion II (D < A): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 28,
    "difficulty": "Medium",
    "question": "Statements: E ≥ F ≥ G ≥ H\nConclusions:\nI. E ≥ H\nII. H ≤ E",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): E ≥ F ≥ G ≥ H\nDerived relation between E and H: E ≥ H.\nConclusion I (E ≥ H): TRUE — it follows.\nDerived relation between H and E: H ≤ E.\nConclusion II (H ≤ E): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 29,
    "difficulty": "Medium",
    "question": "Statements: J = K > L > M\nConclusions:\nI. J > M\nII. J ≥ M",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): J = K > L > M\nDerived relation between J and M: J > M.\nConclusion I (J > M): TRUE — it follows.\nConclusion II (J ≥ M): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 30,
    "difficulty": "Medium",
    "question": "Statements: N > P > Q = R\nConclusions:\nI. N ≥ R\nII. N < R",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): N > P > Q = R\nDerived relation between N and R: N > R.\nConclusion I (N ≥ R): TRUE — it follows.\nConclusion II (N < R): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 31,
    "difficulty": "Medium",
    "question": "Statements: A > B ≥ C > D ≥ E\nConclusions:\nI. A > E\nII. A ≥ E",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): A > B ≥ C > D ≥ E\nDerived relation between A and E: A > E.\nConclusion I (A > E): TRUE — it follows.\nConclusion II (A ≥ E): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 32,
    "difficulty": "Medium",
    "question": "Statements: F ≥ G ≥ H ≥ J ≥ K\nConclusions:\nI. F > K\nII. F ≥ K",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 1,
    "explanation": "Statement(s): F ≥ G ≥ H ≥ J ≥ K\nDerived relation between F and K: F ≥ K.\nConclusion I (F > K): not definitely true — does not follow.\nConclusion II (F ≥ K): TRUE — it follows.\nResult: Only conclusion II follows."
  },
  {
    "id": 33,
    "difficulty": "Medium",
    "question": "Statements: L > M > N ≥ P ≥ Q\nConclusions:\nI. L > Q\nII. L ≥ Q",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): L > M > N ≥ P ≥ Q\nDerived relation between L and Q: L > Q.\nConclusion I (L > Q): TRUE — it follows.\nConclusion II (L ≥ Q): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 34,
    "difficulty": "Medium",
    "question": "Statements: R = S ≥ T ≥ U ≥ V\nConclusions:\nI. R > V\nII. R ≥ V",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 1,
    "explanation": "Statement(s): R = S ≥ T ≥ U ≥ V\nDerived relation between R and V: R ≥ V.\nConclusion I (R > V): not definitely true — does not follow.\nConclusion II (R ≥ V): TRUE — it follows.\nResult: Only conclusion II follows."
  },
  {
    "id": 35,
    "difficulty": "Medium",
    "question": "Statements: W > X < Y ≥ Z > A\nConclusions:\nI. W > A\nII. W ≤ A",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 2,
    "explanation": "Statement(s): W > X < Y ≥ Z > A\nDerived relation between W and A: W ? (cannot be determined) A.\nConclusion I (W > A): not definitely true — does not follow.\nConclusion II (W ≤ A): not definitely true — does not follow.\nResult: Either I or II follows."
  },
  {
    "id": 36,
    "difficulty": "Medium",
    "question": "Statements: B > C = D < E > F\nConclusions:\nI. B > F\nII. B ≥ F",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Statement(s): B > C = D < E > F\nDerived relation between B and F: B ? (cannot be determined) F.\nConclusion I (B > F): not definitely true — does not follow.\nConclusion II (B ≥ F): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 37,
    "difficulty": "Medium",
    "question": "Statements: G ≥ H > J ≥ K ≥ L\nConclusions:\nI. G > L\nII. G ≥ L",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): G ≥ H > J ≥ K ≥ L\nDerived relation between G and L: G > L.\nConclusion I (G > L): TRUE — it follows.\nConclusion II (G ≥ L): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 38,
    "difficulty": "Medium",
    "question": "Statements: M ≥ N ≥ P > Q ≥ R\nConclusions:\nI. M > R\nII. M ≥ R",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): M ≥ N ≥ P > Q ≥ R\nDerived relation between M and R: M > R.\nConclusion I (M > R): TRUE — it follows.\nConclusion II (M ≥ R): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 39,
    "difficulty": "Medium",
    "question": "Statements: S > T ≥ U ≥ V > W\nConclusions:\nI. S > W\nII. S ≥ W",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): S > T ≥ U ≥ V > W\nDerived relation between S and W: S > W.\nConclusion I (S > W): TRUE — it follows.\nConclusion II (S ≥ W): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 40,
    "difficulty": "Medium",
    "question": "Statements: X < Y ≥ Z > A < B\nConclusions:\nI. X < B\nII. X ≥ B",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 2,
    "explanation": "Statement(s): X < Y ≥ Z > A < B\nDerived relation between X and B: X ? (cannot be determined) B.\nConclusion I (X < B): not definitely true — does not follow.\nConclusion II (X ≥ B): not definitely true — does not follow.\nResult: Either I or II follows."
  },
  {
    "id": 41,
    "difficulty": "Medium",
    "question": "If '@' means '>', '#' means '<', '$' means '≥', '%' means '≤', and given: C @ D # E $ F\nConclusions:\nI. C > F\nII. C ≥ F",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Statement(s): C @ D # E $ F\nDerived relation between C and F: C ? (cannot be determined) F.\nConclusion I (C > F): not definitely true — does not follow.\nConclusion II (C ≥ F): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 42,
    "difficulty": "Medium",
    "question": "If 'δ' means '>', 'β' means '<', 'θ' means '≥', 'λ' means '≤', and given: G θ H δ J β K\nConclusions:\nI. G > K\nII. G ≥ K",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Statement(s): G θ H δ J β K\nDerived relation between G and K: G ? (cannot be determined) K.\nConclusion I (G > K): not definitely true — does not follow.\nConclusion II (G ≥ K): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 43,
    "difficulty": "Medium",
    "question": "If '♦' means '>', '♣' means '<', '♠' means '≥', '♥' means '≤', and given: L ♣ M ♠ N ♦ P\nConclusions:\nI. L > P\nII. L ≥ P",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Statement(s): L ♣ M ♠ N ♦ P\nDerived relation between L and P: L ? (cannot be determined) P.\nConclusion I (L > P): not definitely true — does not follow.\nConclusion II (L ≥ P): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 44,
    "difficulty": "Medium",
    "question": "If '©' means '>', '®' means '<', '™' means '≥', '¥' means '≤', and given: Q © R ™ S ® T\nConclusions:\nI. Q > T\nII. Q ≥ T",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Statement(s): Q © R ™ S ® T\nDerived relation between Q and T: Q ? (cannot be determined) T.\nConclusion I (Q > T): not definitely true — does not follow.\nConclusion II (Q ≥ T): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 45,
    "difficulty": "Medium",
    "question": "If '@' means '>', '#' means '<', '$' means '≥', '%' means '≤', and given: U $ V # W @ X\nConclusions:\nI. U > X\nII. U ≥ X",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Statement(s): U $ V # W @ X\nDerived relation between U and X: U ? (cannot be determined) X.\nConclusion I (U > X): not definitely true — does not follow.\nConclusion II (U ≥ X): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 46,
    "difficulty": "Medium",
    "question": "If 'δ' means '>', 'β' means '<', 'θ' means '≥', 'λ' means '≤', and given: Y β Z δ A θ B\nConclusions:\nI. Y > B\nII. Y ≥ B",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Statement(s): Y β Z δ A θ B\nDerived relation between Y and B: Y ? (cannot be determined) B.\nConclusion I (Y > B): not definitely true — does not follow.\nConclusion II (Y ≥ B): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 47,
    "difficulty": "Medium",
    "question": "If '♦' means '>', '♣' means '<', '♠' means '≥', '♥' means '≤', and given: C ♦ D ♣ E ♦ F\nConclusions:\nI. C > F\nII. C ≥ F",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Statement(s): C ♦ D ♣ E ♦ F\nDerived relation between C and F: C ? (cannot be determined) F.\nConclusion I (C > F): not definitely true — does not follow.\nConclusion II (C ≥ F): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 48,
    "difficulty": "Medium",
    "question": "If '©' means '>', '®' means '<', '™' means '≥', '¥' means '≤', and given: G ™ H © J ™ K\nConclusions:\nI. G > K\nII. G ≥ K",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): G ™ H © J ™ K\nDerived relation between G and K: G > K.\nConclusion I (G > K): TRUE — it follows.\nConclusion II (G ≥ K): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 49,
    "difficulty": "Medium",
    "question": "If '@' means '>', '#' means '<', '$' means '≥', '%' means '≤', and given: L # M $ N $ P\nConclusions:\nI. L > P\nII. L ≥ P",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Statement(s): L # M $ N $ P\nDerived relation between L and P: L ? (cannot be determined) P.\nConclusion I (L > P): not definitely true — does not follow.\nConclusion II (L ≥ P): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 50,
    "difficulty": "Medium",
    "question": "If 'δ' means '>', 'β' means '<', 'θ' means '≥', 'λ' means '≤', and given: Q δ R θ S δ T\nConclusions:\nI. Q > T\nII. Q ≥ T",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): Q δ R θ S δ T\nDerived relation between Q and T: Q > T.\nConclusion I (Q > T): TRUE — it follows.\nConclusion II (Q ≥ T): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 51,
    "difficulty": "Medium",
    "question": "Statements: E > F < G\nConclusions:\nI. E > G\nII. E ≤ G",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 2,
    "explanation": "Statement(s): E > F < G\nDerived relation between E and G: E ? (cannot be determined) G.\nConclusion I (E > G): not definitely true — does not follow.\nConclusion II (E ≤ G): not definitely true — does not follow.\nResult: Either I or II follows."
  },
  {
    "id": 52,
    "difficulty": "Medium",
    "question": "Statements: K < L > M\nConclusions:\nI. K < M\nII. K ≥ M",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 2,
    "explanation": "Statement(s): K < L > M\nDerived relation between K and M: K ? (cannot be determined) M.\nConclusion I (K < M): not definitely true — does not follow.\nConclusion II (K ≥ M): not definitely true — does not follow.\nResult: Either I or II follows."
  },
  {
    "id": 53,
    "difficulty": "Medium",
    "question": "Statements: Q > R < S\nConclusions:\nI. Q > S\nII. Q ≤ S",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 2,
    "explanation": "Statement(s): Q > R < S\nDerived relation between Q and S: Q ? (cannot be determined) S.\nConclusion I (Q > S): not definitely true — does not follow.\nConclusion II (Q ≤ S): not definitely true — does not follow.\nResult: Either I or II follows."
  },
  {
    "id": 54,
    "difficulty": "Medium",
    "question": "Statements: V < W > X\nConclusions:\nI. V < X\nII. V ≥ X",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 2,
    "explanation": "Statement(s): V < W > X\nDerived relation between V and X: V ? (cannot be determined) X.\nConclusion I (V < X): not definitely true — does not follow.\nConclusion II (V ≥ X): not definitely true — does not follow.\nResult: Either I or II follows."
  },
  {
    "id": 55,
    "difficulty": "Medium",
    "question": "Statements: A ≥ B ≤ C\nConclusions:\nI. A > C\nII. A ≤ C",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 2,
    "explanation": "Statement(s): A ≥ B ≤ C\nDerived relation between A and C: A ? (cannot be determined) C.\nConclusion I (A > C): not definitely true — does not follow.\nConclusion II (A ≤ C): not definitely true — does not follow.\nResult: Either I or II follows."
  },
  {
    "id": 56,
    "difficulty": "Medium",
    "question": "Statements: F > G < H\nConclusions:\nI. F < H\nII. F ≥ H",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 2,
    "explanation": "Statement(s): F > G < H\nDerived relation between F and H: F ? (cannot be determined) H.\nConclusion I (F < H): not definitely true — does not follow.\nConclusion II (F ≥ H): not definitely true — does not follow.\nResult: Either I or II follows."
  },
  {
    "id": 57,
    "difficulty": "Medium",
    "question": "Statements: L < M > N\nConclusions:\nI. L > N\nII. L ≤ N",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 2,
    "explanation": "Statement(s): L < M > N\nDerived relation between L and N: L ? (cannot be determined) N.\nConclusion I (L > N): not definitely true — does not follow.\nConclusion II (L ≤ N): not definitely true — does not follow.\nResult: Either I or II follows."
  },
  {
    "id": 58,
    "difficulty": "Medium",
    "question": "Statements: R ≥ S ≤ T\nConclusions:\nI. R < T\nII. R ≥ T",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 2,
    "explanation": "Statement(s): R ≥ S ≤ T\nDerived relation between R and T: R ? (cannot be determined) T.\nConclusion I (R < T): not definitely true — does not follow.\nConclusion II (R ≥ T): not definitely true — does not follow.\nResult: Either I or II follows."
  },
  {
    "id": 59,
    "difficulty": "Medium",
    "question": "Statements: W > X < Y\nConclusions:\nI. W > Y\nII. W ≤ Y",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 2,
    "explanation": "Statement(s): W > X < Y\nDerived relation between W and Y: W ? (cannot be determined) Y.\nConclusion I (W > Y): not definitely true — does not follow.\nConclusion II (W ≤ Y): not definitely true — does not follow.\nResult: Either I or II follows."
  },
  {
    "id": 60,
    "difficulty": "Medium",
    "question": "Statements: B < C > D\nConclusions:\nI. B < D\nII. B ≥ D",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 2,
    "explanation": "Statement(s): B < C > D\nDerived relation between B and D: B ? (cannot be determined) D.\nConclusion I (B < D): not definitely true — does not follow.\nConclusion II (B ≥ D): not definitely true — does not follow.\nResult: Either I or II follows."
  },
  {
    "id": 61,
    "difficulty": "Medium",
    "question": "Statements: T < U < V\nConclusions:\nI. V > T\nII. V ≥ T",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): T < U < V\nDerived relation between V and T: V > T.\nConclusion I (V > T): TRUE — it follows.\nConclusion II (V ≥ T): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 62,
    "difficulty": "Medium",
    "question": "Statements: Y ≤ Z < A\nConclusions:\nI. A > Y\nII. A ≥ Y",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): Y ≤ Z < A\nDerived relation between A and Y: A > Y.\nConclusion I (A > Y): TRUE — it follows.\nConclusion II (A ≥ Y): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 63,
    "difficulty": "Medium",
    "question": "Statements: D < E ≤ F\nConclusions:\nI. F > D\nII. F ≥ D",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): D < E ≤ F\nDerived relation between F and D: F > D.\nConclusion I (F > D): TRUE — it follows.\nConclusion II (F ≥ D): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 64,
    "difficulty": "Medium",
    "question": "Statements: J ≤ K ≤ L\nConclusions:\nI. L > J\nII. L ≥ J",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 1,
    "explanation": "Statement(s): J ≤ K ≤ L\nDerived relation between L and J: L ≥ J.\nConclusion I (L > J): not definitely true — does not follow.\nConclusion II (L ≥ J): TRUE — it follows.\nResult: Only conclusion II follows."
  },
  {
    "id": 65,
    "difficulty": "Medium",
    "question": "Statements: P < Q < R\nConclusions:\nI. R > P\nII. R ≥ P",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): P < Q < R\nDerived relation between R and P: R > P.\nConclusion I (R > P): TRUE — it follows.\nConclusion II (R ≥ P): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 66,
    "difficulty": "Medium",
    "question": "Statements: U ≤ V < W\nConclusions:\nI. W > U\nII. W ≥ U",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): U ≤ V < W\nDerived relation between W and U: W > U.\nConclusion I (W > U): TRUE — it follows.\nConclusion II (W ≥ U): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 67,
    "difficulty": "Medium",
    "question": "Statements: Z < A ≤ B\nConclusions:\nI. B > Z\nII. B ≥ Z",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): Z < A ≤ B\nDerived relation between B and Z: B > Z.\nConclusion I (B > Z): TRUE — it follows.\nConclusion II (B ≥ Z): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 68,
    "difficulty": "Medium",
    "question": "Statements: E ≤ F ≤ G\nConclusions:\nI. G > E\nII. G ≥ E",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 1,
    "explanation": "Statement(s): E ≤ F ≤ G\nDerived relation between G and E: G ≥ E.\nConclusion I (G > E): not definitely true — does not follow.\nConclusion II (G ≥ E): TRUE — it follows.\nResult: Only conclusion II follows."
  },
  {
    "id": 69,
    "difficulty": "Medium",
    "question": "Statements: K < L < M\nConclusions:\nI. M > K\nII. M ≥ K",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): K < L < M\nDerived relation between M and K: M > K.\nConclusion I (M > K): TRUE — it follows.\nConclusion II (M ≥ K): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 70,
    "difficulty": "Medium",
    "question": "Statements: Q ≤ R < S\nConclusions:\nI. S > Q\nII. S ≥ Q",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): Q ≤ R < S\nDerived relation between S and Q: S > Q.\nConclusion I (S > Q): TRUE — it follows.\nConclusion II (S ≥ Q): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 71,
    "difficulty": "Medium",
    "question": "Statements: S > T ≥ U > V\nConclusions:\nI. S > V\nII. S ≥ V",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): S > T ≥ U > V\nDerived relation between S and V: S > V.\nConclusion I (S > V): TRUE — it follows.\nConclusion II (S ≥ V): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 72,
    "difficulty": "Medium",
    "question": "Statements: W ≥ X ≥ Y ≥ Z\nConclusions:\nI. W > Z\nII. W ≥ Z",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 1,
    "explanation": "Statement(s): W ≥ X ≥ Y ≥ Z\nDerived relation between W and Z: W ≥ Z.\nConclusion I (W > Z): not definitely true — does not follow.\nConclusion II (W ≥ Z): TRUE — it follows.\nResult: Only conclusion II follows."
  },
  {
    "id": 73,
    "difficulty": "Medium",
    "question": "Statements: A > B > C ≥ D\nConclusions:\nI. A > D\nII. A < D",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): A > B > C ≥ D\nDerived relation between A and D: A > D.\nConclusion I (A > D): TRUE — it follows.\nConclusion II (A < D): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 74,
    "difficulty": "Medium",
    "question": "Statements: E ≥ F > G > H\nConclusions:\nI. E ≥ H\nII. E = H",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): E ≥ F > G > H\nDerived relation between E and H: E > H.\nConclusion I (E ≥ H): TRUE — it follows.\nConclusion II (E = H): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 75,
    "difficulty": "Medium",
    "question": "Statements: J > K ≥ L ≥ M\nConclusions:\nI. J > M\nII. J ≤ M",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): J > K ≥ L ≥ M\nDerived relation between J and M: J > M.\nConclusion I (J > M): TRUE — it follows.\nConclusion II (J ≤ M): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 76,
    "difficulty": "Medium",
    "question": "Statements: N ≥ P > Q ≥ R\nConclusions:\nI. N ≥ R\nII. R ≥ N",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): N ≥ P > Q ≥ R\nDerived relation between N and R: N > R.\nConclusion I (N ≥ R): TRUE — it follows.\nDerived relation between R and N: R < N.\nConclusion II (R ≥ N): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 77,
    "difficulty": "Medium",
    "question": "Statements: S > T > U > V\nConclusions:\nI. S > V\nII. S ≥ V",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): S > T > U > V\nDerived relation between S and V: S > V.\nConclusion I (S > V): TRUE — it follows.\nConclusion II (S ≥ V): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 78,
    "difficulty": "Medium",
    "question": "Statements: W ≥ X ≥ Y ≥ Z\nConclusions:\nI. W ≥ Z\nII. W > Z",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): W ≥ X ≥ Y ≥ Z\nDerived relation between W and Z: W ≥ Z.\nConclusion I (W ≥ Z): TRUE — it follows.\nConclusion II (W > Z): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 79,
    "difficulty": "Medium",
    "question": "Statements: A > B ≥ C > D\nConclusions:\nI. A ≥ D\nII. A > D",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): A > B ≥ C > D\nDerived relation between A and D: A > D.\nConclusion I (A ≥ D): TRUE — it follows.\nConclusion II (A > D): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 80,
    "difficulty": "Medium",
    "question": "Statements: E ≥ F > G ≥ H\nConclusions:\nI. H < E\nII. H ≤ E",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): E ≥ F > G ≥ H\nDerived relation between H and E: H < E.\nConclusion I (H < E): TRUE — it follows.\nConclusion II (H ≤ E): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 81,
    "difficulty": "Medium",
    "question": "Statements: J > K > L ≥ M > N\nConclusions:\nI. K > N\nII. K ≥ N",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): J > K > L ≥ M > N\nDerived relation between K and N: K > N.\nConclusion I (K > N): TRUE — it follows.\nConclusion II (K ≥ N): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 82,
    "difficulty": "Medium",
    "question": "Statements: P ≥ Q ≥ R ≥ S ≥ T\nConclusions:\nI. P > T\nII. P ≥ T",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 1,
    "explanation": "Statement(s): P ≥ Q ≥ R ≥ S ≥ T\nDerived relation between P and T: P ≥ T.\nConclusion I (P > T): not definitely true — does not follow.\nConclusion II (P ≥ T): TRUE — it follows.\nResult: Only conclusion II follows."
  },
  {
    "id": 83,
    "difficulty": "Medium",
    "question": "Statements: U > V ≥ W > X > Y\nConclusions:\nI. V ≥ X\nII. V = X",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): U > V ≥ W > X > Y\nDerived relation between V and X: V > X.\nConclusion I (V ≥ X): TRUE — it follows.\nConclusion II (V = X): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 84,
    "difficulty": "Medium",
    "question": "Statements: Z ≥ A ≥ B > C ≥ D\nConclusions:\nI. Z ≥ B\nII. Z < B",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): Z ≥ A ≥ B > C ≥ D\nDerived relation between Z and B: Z ≥ B.\nConclusion I (Z ≥ B): TRUE — it follows.\nConclusion II (Z < B): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 85,
    "difficulty": "Medium",
    "question": "Statements: E > F > G > H ≥ J\nConclusions:\nI. G > J\nII. G ≥ J",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): E > F > G > H ≥ J\nDerived relation between G and J: G > J.\nConclusion I (G > J): TRUE — it follows.\nConclusion II (G ≥ J): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 86,
    "difficulty": "Medium",
    "question": "Statements: K ≥ L > M ≥ N > P\nConclusions:\nI. K ≥ P\nII. P > K",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): K ≥ L > M ≥ N > P\nDerived relation between K and P: K > P.\nConclusion I (K ≥ P): TRUE — it follows.\nDerived relation between P and K: P < K.\nConclusion II (P > K): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 87,
    "difficulty": "Medium",
    "question": "Statements: Q > R ≥ S ≥ T > U\nConclusions:\nI. R > T\nII. R ≤ T",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 2,
    "explanation": "Statement(s): Q > R ≥ S ≥ T > U\nDerived relation between R and T: R ≥ T.\nConclusion I (R > T): not definitely true — does not follow.\nConclusion II (R ≤ T): not definitely true — does not follow.\nResult: Either I or II follows."
  },
  {
    "id": 88,
    "difficulty": "Medium",
    "question": "Statements: V ≥ W ≥ X ≥ Y > Z\nConclusions:\nI. V ≥ Y\nII. Y ≥ V",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): V ≥ W ≥ X ≥ Y > Z\nDerived relation between V and Y: V ≥ Y.\nConclusion I (V ≥ Y): TRUE — it follows.\nDerived relation between Y and V: Y ≤ V.\nConclusion II (Y ≥ V): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 89,
    "difficulty": "Medium",
    "question": "Statements: A > B > C ≥ D ≥ E\nConclusions:\nI. A > E\nII. B > D",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): A > B > C ≥ D ≥ E\nDerived relation between A and E: A > E.\nConclusion I (A > E): TRUE — it follows.\nDerived relation between B and D: B > D.\nConclusion II (B > D): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 90,
    "difficulty": "Medium",
    "question": "Statements: F ≥ G > H > J > K\nConclusions:\nI. F ≥ G\nII. F = G",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): F ≥ G > H > J > K\nDerived relation between F and G: F ≥ G.\nConclusion I (F ≥ G): TRUE — it follows.\nConclusion II (F = G): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 91,
    "difficulty": "Medium",
    "question": "Statement I: L > M > N.  Statement II: N > P > Q.\nConclusions:\nI. L > Q\nII. L ≥ Q",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): Statement I: L > M > N.  Statement II: N > P > Q.\nDerived relation between L and Q: L > Q.\nConclusion I (L > Q): TRUE — it follows.\nConclusion II (L ≥ Q): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 92,
    "difficulty": "Medium",
    "question": "Statement I: R ≥ S ≥ T.  Statement II: T ≥ U ≥ V.\nConclusions:\nI. R > V\nII. R ≥ V",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 1,
    "explanation": "Statement(s): Statement I: R ≥ S ≥ T.  Statement II: T ≥ U ≥ V.\nDerived relation between R and V: R ≥ V.\nConclusion I (R > V): not definitely true — does not follow.\nConclusion II (R ≥ V): TRUE — it follows.\nResult: Only conclusion II follows."
  },
  {
    "id": 93,
    "difficulty": "Medium",
    "question": "Statement I: W > X ≥ Y.  Statement II: Y ≥ Z > A.\nConclusions:\nI. W > A\nII. A < W",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): Statement I: W > X ≥ Y.  Statement II: Y ≥ Z > A.\nDerived relation between W and A: W > A.\nConclusion I (W > A): TRUE — it follows.\nDerived relation between A and W: A < W.\nConclusion II (A < W): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 94,
    "difficulty": "Medium",
    "question": "Statement I: B ≥ C ≥ D.  Statement II: D ≥ E ≥ F.\nConclusions:\nI. B ≥ F\nII. B = F",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): Statement I: B ≥ C ≥ D.  Statement II: D ≥ E ≥ F.\nDerived relation between B and F: B ≥ F.\nConclusion I (B ≥ F): TRUE — it follows.\nConclusion II (B = F): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 95,
    "difficulty": "Medium",
    "question": "Statement I: G > H > J.  Statement II: J < K < L.\nConclusions:\nI. G > L\nII. G ≤ L",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 2,
    "explanation": "Statement(s): Statement I: G > H > J.  Statement II: J < K < L.\nDerived relation between G and L: G ? (cannot be determined) L.\nConclusion I (G > L): not definitely true — does not follow.\nConclusion II (G ≤ L): not definitely true — does not follow.\nResult: Either I or II follows."
  },
  {
    "id": 96,
    "difficulty": "Medium",
    "question": "Statement I: M ≥ N > P.  Statement II: P < Q ≥ R.\nConclusions:\nI. M > R\nII. M ≥ R",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Statement(s): Statement I: M ≥ N > P.  Statement II: P < Q ≥ R.\nDerived relation between M and R: M ? (cannot be determined) R.\nConclusion I (M > R): not definitely true — does not follow.\nConclusion II (M ≥ R): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 97,
    "difficulty": "Medium",
    "question": "Statement I: S > T ≥ U.  Statement II: U > V ≥ W.\nConclusions:\nI. S > W\nII. T > V",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): Statement I: S > T ≥ U.  Statement II: U > V ≥ W.\nDerived relation between S and W: S > W.\nConclusion I (S > W): TRUE — it follows.\nDerived relation between T and V: T > V.\nConclusion II (T > V): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 98,
    "difficulty": "Medium",
    "question": "Statement I: X ≥ Y ≥ Z.  Statement II: Z > A ≥ B.\nConclusions:\nI. X ≥ B\nII. B ≥ X",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): Statement I: X ≥ Y ≥ Z.  Statement II: Z > A ≥ B.\nDerived relation between X and B: X > B.\nConclusion I (X ≥ B): TRUE — it follows.\nDerived relation between B and X: B < X.\nConclusion II (B ≥ X): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 99,
    "difficulty": "Medium",
    "question": "Statement I: C > D > E.  Statement II: E > F ≥ G.\nConclusions:\nI. E > G\nII. E ≥ G",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): Statement I: C > D > E.  Statement II: E > F ≥ G.\nDerived relation between E and G: E > G.\nConclusion I (E > G): TRUE — it follows.\nConclusion II (E ≥ G): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 100,
    "difficulty": "Medium",
    "question": "Statement I: H ≥ J > K.  Statement II: K ≥ L > M.\nConclusions:\nI. H ≥ K\nII. H < K",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): Statement I: H ≥ J > K.  Statement II: K ≥ L > M.\nDerived relation between H and K: H > K.\nConclusion I (H ≥ K): TRUE — it follows.\nConclusion II (H < K): not definitely true — does not follow.\nResult: Only conclusion I follows."
  }
];

export const mcqQuestions = [
  {
    "id": 1,
    "difficulty": "Hard",
    "question": "Statements: A > B > C ≥ D > E > F\nConclusions:\nI. A > F\nII. A ≥ F",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): A > B > C ≥ D > E > F\nDerived relation between A and F: A > F.\nConclusion I (A > F): TRUE — it follows.\nConclusion II (A ≥ F): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 2,
    "difficulty": "Hard",
    "question": "Statements: G ≥ H ≥ J ≥ K ≥ L ≥ M\nConclusions:\nI. G > M\nII. G ≥ M",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 1,
    "explanation": "Statement(s): G ≥ H ≥ J ≥ K ≥ L ≥ M\nDerived relation between G and M: G ≥ M.\nConclusion I (G > M): not definitely true — does not follow.\nConclusion II (G ≥ M): TRUE — it follows.\nResult: Only conclusion II follows."
  },
  {
    "id": 3,
    "difficulty": "Hard",
    "question": "Statements: N > P ≥ Q > R > S ≥ T\nConclusions:\nI. N ≥ R\nII. N = R",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): N > P ≥ Q > R > S ≥ T\nDerived relation between N and R: N > R.\nConclusion I (N ≥ R): TRUE — it follows.\nConclusion II (N = R): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 4,
    "difficulty": "Hard",
    "question": "Statements: U ≥ V ≥ W > X ≥ Y > Z\nConclusions:\nI. U ≥ W\nII. W ≥ U",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): U ≥ V ≥ W > X ≥ Y > Z\nDerived relation between U and W: U ≥ W.\nConclusion I (U ≥ W): TRUE — it follows.\nDerived relation between W and U: W ≤ U.\nConclusion II (W ≥ U): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 5,
    "difficulty": "Hard",
    "question": "Statements: A > B > C ≥ D ≥ E > F\nConclusions:\nI. B > E\nII. B ≥ E",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): A > B > C ≥ D ≥ E > F\nDerived relation between B and E: B > E.\nConclusion I (B > E): TRUE — it follows.\nConclusion II (B ≥ E): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 6,
    "difficulty": "Hard",
    "question": "Statements: G ≥ H > J ≥ K > L ≥ M\nConclusions:\nI. G > M\nII. G ≤ M",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): G ≥ H > J ≥ K > L ≥ M\nDerived relation between G and M: G > M.\nConclusion I (G > M): TRUE — it follows.\nConclusion II (G ≤ M): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 7,
    "difficulty": "Hard",
    "question": "Statements: N > P ≥ Q ≥ R > S > T\nConclusions:\nI. Q ≥ T\nII. T > Q",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): N > P ≥ Q ≥ R > S > T\nDerived relation between Q and T: Q > T.\nConclusion I (Q ≥ T): TRUE — it follows.\nDerived relation between T and Q: T < Q.\nConclusion II (T > Q): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 8,
    "difficulty": "Hard",
    "question": "Statements: U ≥ V ≥ W ≥ X ≥ Y > Z\nConclusions:\nI. U ≥ Y\nII. U > Y",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): U ≥ V ≥ W ≥ X ≥ Y > Z\nDerived relation between U and Y: U ≥ Y.\nConclusion I (U ≥ Y): TRUE — it follows.\nConclusion II (U > Y): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 9,
    "difficulty": "Hard",
    "question": "Statements: A > B > C > D ≥ E ≥ F\nConclusions:\nI. A > F\nII. D > F",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): A > B > C > D ≥ E ≥ F\nDerived relation between A and F: A > F.\nConclusion I (A > F): TRUE — it follows.\nDerived relation between D and F: D ≥ F.\nConclusion II (D > F): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 10,
    "difficulty": "Hard",
    "question": "Statements: G ≥ H > J > K > L ≥ M\nConclusions:\nI. G > K\nII. K ≥ G",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): G ≥ H > J > K > L ≥ M\nDerived relation between G and K: G > K.\nConclusion I (G > K): TRUE — it follows.\nDerived relation between K and G: K < G.\nConclusion II (K ≥ G): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 11,
    "difficulty": "Hard",
    "question": "If '@' means '>', '#' means '<', '$' means '≥', '%' means '≤', '&' means '=', and given: N @ P # Q $ R & S\nConclusions:\nI. N > S\nII. N ≥ S",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Statement(s): N @ P # Q $ R & S\nDerived relation between N and S: N ? (cannot be determined) S.\nConclusion I (N > S): not definitely true — does not follow.\nConclusion II (N ≥ S): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 12,
    "difficulty": "Hard",
    "question": "If 'δ' means '>', 'β' means '<', 'θ' means '≥', 'λ' means '≤', 'μ' means '=', and given: T θ U δ V μ W β X\nConclusions:\nI. T > X\nII. T ≥ X",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Statement(s): T θ U δ V μ W β X\nDerived relation between T and X: T ? (cannot be determined) X.\nConclusion I (T > X): not definitely true — does not follow.\nConclusion II (T ≥ X): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 13,
    "difficulty": "Hard",
    "question": "If '♦' means '>', '♣' means '<', '♠' means '≥', '♥' means '≤', '★' means '=', and given: Y ♣ Z ♠ A ♦ B ♥ C\nConclusions:\nI. Y > C\nII. Y ≥ C",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Statement(s): Y ♣ Z ♠ A ♦ B ♥ C\nDerived relation between Y and C: Y ? (cannot be determined) C.\nConclusion I (Y > C): not definitely true — does not follow.\nConclusion II (Y ≥ C): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 14,
    "difficulty": "Hard",
    "question": "If '@' means '>', '#' means '<', '$' means '≥', '%' means '≤', '&' means '=', and given: D @ E & F # G $ H\nConclusions:\nI. D > H\nII. D ≥ H",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Statement(s): D @ E & F # G $ H\nDerived relation between D and H: D ? (cannot be determined) H.\nConclusion I (D > H): not definitely true — does not follow.\nConclusion II (D ≥ H): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 15,
    "difficulty": "Hard",
    "question": "If 'δ' means '>', 'β' means '<', 'θ' means '≥', 'λ' means '≤', 'μ' means '=', and given: J θ K β L θ M δ N\nConclusions:\nI. J > N\nII. J ≥ N",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Statement(s): J θ K β L θ M δ N\nDerived relation between J and N: J ? (cannot be determined) N.\nConclusion I (J > N): not definitely true — does not follow.\nConclusion II (J ≥ N): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 16,
    "difficulty": "Hard",
    "question": "If '♦' means '>', '♣' means '<', '♠' means '≥', '♥' means '≤', '★' means '=', and given: P ★ Q ♦ R ♥ S ♣ T\nConclusions:\nI. P > T\nII. P ≥ T",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Statement(s): P ★ Q ♦ R ♥ S ♣ T\nDerived relation between P and T: P ? (cannot be determined) T.\nConclusion I (P > T): not definitely true — does not follow.\nConclusion II (P ≥ T): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 17,
    "difficulty": "Hard",
    "question": "If '@' means '>', '#' means '<', '$' means '≥', '%' means '≤', '&' means '=', and given: U @ V $ W & X $ Y\nConclusions:\nI. U > Y\nII. U ≥ Y",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): U @ V $ W & X $ Y\nDerived relation between U and Y: U > Y.\nConclusion I (U > Y): TRUE — it follows.\nConclusion II (U ≥ Y): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 18,
    "difficulty": "Hard",
    "question": "If 'δ' means '>', 'β' means '<', 'θ' means '≥', 'λ' means '≤', 'μ' means '=', and given: Z β A μ B δ C θ D\nConclusions:\nI. Z > D\nII. Z ≥ D",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Statement(s): Z β A μ B δ C θ D\nDerived relation between Z and D: Z ? (cannot be determined) D.\nConclusion I (Z > D): not definitely true — does not follow.\nConclusion II (Z ≥ D): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 19,
    "difficulty": "Hard",
    "question": "If '♦' means '>', '♣' means '<', '♠' means '≥', '♥' means '≤', '★' means '=', and given: E ♠ F ♠ G ♣ H ♦ J\nConclusions:\nI. E > J\nII. E ≥ J",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Statement(s): E ♠ F ♠ G ♣ H ♦ J\nDerived relation between E and J: E ? (cannot be determined) J.\nConclusion I (E > J): not definitely true — does not follow.\nConclusion II (E ≥ J): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 20,
    "difficulty": "Hard",
    "question": "If '@' means '>', '#' means '<', '$' means '≥', '%' means '≤', '&' means '=', and given: K @ L # M & N $ P\nConclusions:\nI. K > P\nII. K ≥ P",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Statement(s): K @ L # M & N $ P\nDerived relation between K and P: K ? (cannot be determined) P.\nConclusion I (K > P): not definitely true — does not follow.\nConclusion II (K ≥ P): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 21,
    "difficulty": "Hard",
    "question": "Statements: Q > R > S ≥ T > U\nConclusions:\nI. Q > U\nII. Q ≥ U\nIII. R > T\n\nWhich of the conclusions follow?",
    "options": [
      "All three conclusions follow",
      "None of the conclusions follow",
      "Only conclusions I and II follow",
      "Only conclusions I and III follow",
      "Only conclusion III follows"
    ],
    "correct": 0,
    "explanation": "Chain: Q > R > S ≥ T > U\nI. Q > U → follows.\nII. Q ≥ U → follows.\nIII. R > T → follows.\nResult: All three conclusions follow."
  },
  {
    "id": 22,
    "difficulty": "Hard",
    "question": "Statements: V ≥ W > X > Y ≥ Z\nConclusions:\nI. V > Z\nII. V ≥ Z\nIII. W > Y\n\nWhich of the conclusions follow?",
    "options": [
      "All three conclusions follow",
      "None of the conclusions follow",
      "Only conclusions I and II follow",
      "Only conclusions I and III follow",
      "Only conclusion III follows"
    ],
    "correct": 0,
    "explanation": "Chain: V ≥ W > X > Y ≥ Z\nI. V > Z → follows.\nII. V ≥ Z → follows.\nIII. W > Y → follows.\nResult: All three conclusions follow."
  },
  {
    "id": 23,
    "difficulty": "Hard",
    "question": "Statements: A > B ≥ C > D > E\nConclusions:\nI. A > E\nII. A ≥ E\nIII. B > D\n\nWhich of the conclusions follow?",
    "options": [
      "All three conclusions follow",
      "None of the conclusions follow",
      "Only conclusions I and II follow",
      "Only conclusions I and III follow",
      "Only conclusion III follows"
    ],
    "correct": 0,
    "explanation": "Chain: A > B ≥ C > D > E\nI. A > E → follows.\nII. A ≥ E → follows.\nIII. B > D → follows.\nResult: All three conclusions follow."
  },
  {
    "id": 24,
    "difficulty": "Hard",
    "question": "Statements: F ≥ G ≥ H > J ≥ K\nConclusions:\nI. F > K\nII. F ≥ K\nIII. G > J\n\nWhich of the conclusions follow?",
    "options": [
      "All three conclusions follow",
      "None of the conclusions follow",
      "Only conclusions I and II follow",
      "Only conclusions I and III follow",
      "Only conclusion III follows"
    ],
    "correct": 0,
    "explanation": "Chain: F ≥ G ≥ H > J ≥ K\nI. F > K → follows.\nII. F ≥ K → follows.\nIII. G > J → follows.\nResult: All three conclusions follow."
  },
  {
    "id": 25,
    "difficulty": "Hard",
    "question": "Statements: L > M > N > P ≥ Q\nConclusions:\nI. L > Q\nII. L ≥ Q\nIII. M > P\n\nWhich of the conclusions follow?",
    "options": [
      "All three conclusions follow",
      "None of the conclusions follow",
      "Only conclusions I and II follow",
      "Only conclusions I and III follow",
      "Only conclusion III follows"
    ],
    "correct": 0,
    "explanation": "Chain: L > M > N > P ≥ Q\nI. L > Q → follows.\nII. L ≥ Q → follows.\nIII. M > P → follows.\nResult: All three conclusions follow."
  },
  {
    "id": 26,
    "difficulty": "Hard",
    "question": "Statements: R ≥ S > T ≥ U > V\nConclusions:\nI. R > V\nII. R ≥ V\nIII. S > U\n\nWhich of the conclusions follow?",
    "options": [
      "All three conclusions follow",
      "None of the conclusions follow",
      "Only conclusions I and II follow",
      "Only conclusions I and III follow",
      "Only conclusion III follows"
    ],
    "correct": 0,
    "explanation": "Chain: R ≥ S > T ≥ U > V\nI. R > V → follows.\nII. R ≥ V → follows.\nIII. S > U → follows.\nResult: All three conclusions follow."
  },
  {
    "id": 27,
    "difficulty": "Hard",
    "question": "Statements: W > X ≥ Y ≥ Z > A\nConclusions:\nI. W > A\nII. W ≥ A\nIII. X > Z\n\nWhich of the conclusions follow?",
    "options": [
      "All three conclusions follow",
      "None of the conclusions follow",
      "Only conclusions I and II follow",
      "Only conclusions I and III follow",
      "Only conclusion III follows"
    ],
    "correct": 2,
    "explanation": "Chain: W > X ≥ Y ≥ Z > A\nI. W > A → follows.\nII. W ≥ A → follows.\nIII. X > Z → does not follow.\nResult: Only conclusions I and II follow."
  },
  {
    "id": 28,
    "difficulty": "Hard",
    "question": "Statements: B ≥ C ≥ D ≥ E > F\nConclusions:\nI. B > F\nII. B ≥ F\nIII. C > E\n\nWhich of the conclusions follow?",
    "options": [
      "All three conclusions follow",
      "None of the conclusions follow",
      "Only conclusions I and II follow",
      "Only conclusions I and III follow",
      "Only conclusion III follows"
    ],
    "correct": 2,
    "explanation": "Chain: B ≥ C ≥ D ≥ E > F\nI. B > F → follows.\nII. B ≥ F → follows.\nIII. C > E → does not follow.\nResult: Only conclusions I and II follow."
  },
  {
    "id": 29,
    "difficulty": "Hard",
    "question": "Statements: G > H > J ≥ K ≥ L\nConclusions:\nI. G > L\nII. G ≥ L\nIII. H > K\n\nWhich of the conclusions follow?",
    "options": [
      "All three conclusions follow",
      "None of the conclusions follow",
      "Only conclusions I and II follow",
      "Only conclusions I and III follow",
      "Only conclusion III follows"
    ],
    "correct": 0,
    "explanation": "Chain: G > H > J ≥ K ≥ L\nI. G > L → follows.\nII. G ≥ L → follows.\nIII. H > K → follows.\nResult: All three conclusions follow."
  },
  {
    "id": 30,
    "difficulty": "Hard",
    "question": "Statements: M ≥ N > P > Q > R\nConclusions:\nI. M > R\nII. M ≥ R\nIII. N > Q\n\nWhich of the conclusions follow?",
    "options": [
      "All three conclusions follow",
      "None of the conclusions follow",
      "Only conclusions I and II follow",
      "Only conclusions I and III follow",
      "Only conclusion III follows"
    ],
    "correct": 0,
    "explanation": "Chain: M ≥ N > P > Q > R\nI. M > R → follows.\nII. M ≥ R → follows.\nIII. N > Q → follows.\nResult: All three conclusions follow."
  },
  {
    "id": 31,
    "difficulty": "Hard",
    "question": "Statements: C > D < E\nConclusions:\nI. C > E\nII. It is not true that C ≤ E",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 2,
    "explanation": "Chain: C > D < E. Derived relation between C and E: indeterminate.\nConclusion I (C > E): does not follow.\nConclusion II (\"It is not true that C ≤ E\", i.e. C > E): this is logically identical to Conclusion I, so it has the same truth value.\nSince both conclusions express the same underlying claim, the result is: Either I or II follows."
  },
  {
    "id": 32,
    "difficulty": "Hard",
    "question": "Statements: F < G > H\nConclusions:\nI. F > H\nII. It is not true that F ≤ H",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 2,
    "explanation": "Chain: F < G > H. Derived relation between F and H: indeterminate.\nConclusion I (F > H): does not follow.\nConclusion II (\"It is not true that F ≤ H\", i.e. F > H): this is logically identical to Conclusion I, so it has the same truth value.\nSince both conclusions express the same underlying claim, the result is: Either I or II follows."
  },
  {
    "id": 33,
    "difficulty": "Hard",
    "question": "Statements: J ≥ K ≤ L\nConclusions:\nI. J > L\nII. It is not true that J ≤ L",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 2,
    "explanation": "Chain: J ≥ K ≤ L. Derived relation between J and L: indeterminate.\nConclusion I (J > L): does not follow.\nConclusion II (\"It is not true that J ≤ L\", i.e. J > L): this is logically identical to Conclusion I, so it has the same truth value.\nSince both conclusions express the same underlying claim, the result is: Either I or II follows."
  },
  {
    "id": 34,
    "difficulty": "Hard",
    "question": "Statements: M > N < P\nConclusions:\nI. M > P\nII. It is not true that M ≤ P",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 2,
    "explanation": "Chain: M > N < P. Derived relation between M and P: indeterminate.\nConclusion I (M > P): does not follow.\nConclusion II (\"It is not true that M ≤ P\", i.e. M > P): this is logically identical to Conclusion I, so it has the same truth value.\nSince both conclusions express the same underlying claim, the result is: Either I or II follows."
  },
  {
    "id": 35,
    "difficulty": "Hard",
    "question": "Statements: Q < R > S\nConclusions:\nI. Q > S\nII. It is not true that Q ≤ S",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 2,
    "explanation": "Chain: Q < R > S. Derived relation between Q and S: indeterminate.\nConclusion I (Q > S): does not follow.\nConclusion II (\"It is not true that Q ≤ S\", i.e. Q > S): this is logically identical to Conclusion I, so it has the same truth value.\nSince both conclusions express the same underlying claim, the result is: Either I or II follows."
  },
  {
    "id": 36,
    "difficulty": "Hard",
    "question": "Statements: T ≥ U ≤ V\nConclusions:\nI. T > V\nII. It is not true that T ≤ V",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 2,
    "explanation": "Chain: T ≥ U ≤ V. Derived relation between T and V: indeterminate.\nConclusion I (T > V): does not follow.\nConclusion II (\"It is not true that T ≤ V\", i.e. T > V): this is logically identical to Conclusion I, so it has the same truth value.\nSince both conclusions express the same underlying claim, the result is: Either I or II follows."
  },
  {
    "id": 37,
    "difficulty": "Hard",
    "question": "Statements: W > X < Y\nConclusions:\nI. W > Y\nII. It is not true that W ≤ Y",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 2,
    "explanation": "Chain: W > X < Y. Derived relation between W and Y: indeterminate.\nConclusion I (W > Y): does not follow.\nConclusion II (\"It is not true that W ≤ Y\", i.e. W > Y): this is logically identical to Conclusion I, so it has the same truth value.\nSince both conclusions express the same underlying claim, the result is: Either I or II follows."
  },
  {
    "id": 38,
    "difficulty": "Hard",
    "question": "Statements: Z < A > B\nConclusions:\nI. Z > B\nII. It is not true that Z ≤ B",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 2,
    "explanation": "Chain: Z < A > B. Derived relation between Z and B: indeterminate.\nConclusion I (Z > B): does not follow.\nConclusion II (\"It is not true that Z ≤ B\", i.e. Z > B): this is logically identical to Conclusion I, so it has the same truth value.\nSince both conclusions express the same underlying claim, the result is: Either I or II follows."
  },
  {
    "id": 39,
    "difficulty": "Hard",
    "question": "Statements: C ≥ D ≤ E\nConclusions:\nI. C > E\nII. It is not true that C ≤ E",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 2,
    "explanation": "Chain: C ≥ D ≤ E. Derived relation between C and E: indeterminate.\nConclusion I (C > E): does not follow.\nConclusion II (\"It is not true that C ≤ E\", i.e. C > E): this is logically identical to Conclusion I, so it has the same truth value.\nSince both conclusions express the same underlying claim, the result is: Either I or II follows."
  },
  {
    "id": 40,
    "difficulty": "Hard",
    "question": "Statements: F > G < H\nConclusions:\nI. F > H\nII. It is not true that F ≤ H",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 2,
    "explanation": "Chain: F > G < H. Derived relation between F and H: indeterminate.\nConclusion I (F > H): does not follow.\nConclusion II (\"It is not true that F ≤ H\", i.e. F > H): this is logically identical to Conclusion I, so it has the same truth value.\nSince both conclusions express the same underlying claim, the result is: Either I or II follows."
  },
  {
    "id": 41,
    "difficulty": "Hard",
    "question": "Statements: J > K < L ≥ M\nConclusions:\nI. J > L\nII. K > M",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Statement(s): J > K < L ≥ M\nDerived relation between J and L: J ? (cannot be determined) L.\nConclusion I (J > L): not definitely true — does not follow.\nDerived relation between K and M: K ? (cannot be determined) M.\nConclusion II (K > M): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 42,
    "difficulty": "Hard",
    "question": "Statements: N ≥ P > Q < R\nConclusions:\nI. N > Q\nII. P > R",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): N ≥ P > Q < R\nDerived relation between N and Q: N > Q.\nConclusion I (N > Q): TRUE — it follows.\nDerived relation between P and R: P ? (cannot be determined) R.\nConclusion II (P > R): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 43,
    "difficulty": "Hard",
    "question": "Statements: S < T ≥ U > V\nConclusions:\nI. S > U\nII. T > V",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 1,
    "explanation": "Statement(s): S < T ≥ U > V\nDerived relation between S and U: S ? (cannot be determined) U.\nConclusion I (S > U): not definitely true — does not follow.\nDerived relation between T and V: T > V.\nConclusion II (T > V): TRUE — it follows.\nResult: Only conclusion II follows."
  },
  {
    "id": 44,
    "difficulty": "Hard",
    "question": "Statements: W > X ≥ Y < Z\nConclusions:\nI. W > Y\nII. X > Z",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): W > X ≥ Y < Z\nDerived relation between W and Y: W > Y.\nConclusion I (W > Y): TRUE — it follows.\nDerived relation between X and Z: X ? (cannot be determined) Z.\nConclusion II (X > Z): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 45,
    "difficulty": "Hard",
    "question": "Statements: A ≥ B < C > D\nConclusions:\nI. A > C\nII. B > D",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Statement(s): A ≥ B < C > D\nDerived relation between A and C: A ? (cannot be determined) C.\nConclusion I (A > C): not definitely true — does not follow.\nDerived relation between B and D: B ? (cannot be determined) D.\nConclusion II (B > D): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 46,
    "difficulty": "Hard",
    "question": "Statements: E < F > G ≥ H\nConclusions:\nI. E > G\nII. F > H",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 1,
    "explanation": "Statement(s): E < F > G ≥ H\nDerived relation between E and G: E ? (cannot be determined) G.\nConclusion I (E > G): not definitely true — does not follow.\nDerived relation between F and H: F > H.\nConclusion II (F > H): TRUE — it follows.\nResult: Only conclusion II follows."
  },
  {
    "id": 47,
    "difficulty": "Hard",
    "question": "Statements: J > K < L > M\nConclusions:\nI. J > L\nII. K > M",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Statement(s): J > K < L > M\nDerived relation between J and L: J ? (cannot be determined) L.\nConclusion I (J > L): not definitely true — does not follow.\nDerived relation between K and M: K ? (cannot be determined) M.\nConclusion II (K > M): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 48,
    "difficulty": "Hard",
    "question": "Statements: N ≥ P > Q ≥ R\nConclusions:\nI. N > Q\nII. P > R",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): N ≥ P > Q ≥ R\nDerived relation between N and Q: N > Q.\nConclusion I (N > Q): TRUE — it follows.\nDerived relation between P and R: P > R.\nConclusion II (P > R): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 49,
    "difficulty": "Hard",
    "question": "Statements: S < T ≥ U ≥ V\nConclusions:\nI. S > U\nII. T > V",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Statement(s): S < T ≥ U ≥ V\nDerived relation between S and U: S ? (cannot be determined) U.\nConclusion I (S > U): not definitely true — does not follow.\nDerived relation between T and V: T ≥ V.\nConclusion II (T > V): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 50,
    "difficulty": "Hard",
    "question": "Statements: W > X ≥ Y > Z\nConclusions:\nI. W > Y\nII. X > Z",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): W > X ≥ Y > Z\nDerived relation between W and Y: W > Y.\nConclusion I (W > Y): TRUE — it follows.\nDerived relation between X and Z: X > Z.\nConclusion II (X > Z): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 51,
    "difficulty": "Very Hard",
    "question": "Statements: A > B ≥ C = D > E ≥ F > G\nConclusions:\nI. A > G\nII. A ≥ G",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): A > B ≥ C = D > E ≥ F > G\nDerived relation between A and G: A > G.\nConclusion I (A > G): TRUE — it follows.\nConclusion II (A ≥ G): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 52,
    "difficulty": "Very Hard",
    "question": "Statements: H ≥ J > K > L = M ≥ N > P\nConclusions:\nI. H > P\nII. H ≥ P",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): H ≥ J > K > L = M ≥ N > P\nDerived relation between H and P: H > P.\nConclusion I (H > P): TRUE — it follows.\nConclusion II (H ≥ P): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 53,
    "difficulty": "Very Hard",
    "question": "Statements: Q > R = S ≥ T > U > V ≥ W\nConclusions:\nI. Q > W\nII. Q ≥ W",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): Q > R = S ≥ T > U > V ≥ W\nDerived relation between Q and W: Q > W.\nConclusion I (Q > W): TRUE — it follows.\nConclusion II (Q ≥ W): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 54,
    "difficulty": "Very Hard",
    "question": "Statements: X ≥ Y ≥ Z > A = B > C ≥ D\nConclusions:\nI. X > D\nII. X ≥ D",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): X ≥ Y ≥ Z > A = B > C ≥ D\nDerived relation between X and D: X > D.\nConclusion I (X > D): TRUE — it follows.\nConclusion II (X ≥ D): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 55,
    "difficulty": "Very Hard",
    "question": "Statements: E > F > G ≥ H ≥ J = K > L\nConclusions:\nI. E > L\nII. E ≥ L",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): E > F > G ≥ H ≥ J = K > L\nDerived relation between E and L: E > L.\nConclusion I (E > L): TRUE — it follows.\nConclusion II (E ≥ L): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 56,
    "difficulty": "Very Hard",
    "question": "Statements: M ≥ N = P > Q ≥ R > S ≥ T\nConclusions:\nI. M > T\nII. M ≥ T",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): M ≥ N = P > Q ≥ R > S ≥ T\nDerived relation between M and T: M > T.\nConclusion I (M > T): TRUE — it follows.\nConclusion II (M ≥ T): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 57,
    "difficulty": "Very Hard",
    "question": "Statements: U > V ≥ W > X = Y ≥ Z > A\nConclusions:\nI. U > A\nII. U ≥ A",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): U > V ≥ W > X = Y ≥ Z > A\nDerived relation between U and A: U > A.\nConclusion I (U > A): TRUE — it follows.\nConclusion II (U ≥ A): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 58,
    "difficulty": "Very Hard",
    "question": "Statements: B ≥ C > D = E ≥ F ≥ G > H\nConclusions:\nI. B > H\nII. B ≥ H",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): B ≥ C > D = E ≥ F ≥ G > H\nDerived relation between B and H: B > H.\nConclusion I (B > H): TRUE — it follows.\nConclusion II (B ≥ H): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 59,
    "difficulty": "Very Hard",
    "question": "Statements: J > K ≥ L ≥ M > N = P ≥ Q\nConclusions:\nI. J > Q\nII. J ≥ Q",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): J > K ≥ L ≥ M > N = P ≥ Q\nDerived relation between J and Q: J > Q.\nConclusion I (J > Q): TRUE — it follows.\nConclusion II (J ≥ Q): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 60,
    "difficulty": "Very Hard",
    "question": "Statements: R ≥ S > T ≥ U = V > W > X\nConclusions:\nI. R > X\nII. R ≥ X",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): R ≥ S > T ≥ U = V > W > X\nDerived relation between R and X: R > X.\nConclusion I (R > X): TRUE — it follows.\nConclusion II (R ≥ X): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 61,
    "difficulty": "Very Hard",
    "question": "Decoding is in two steps.\nStep 1 — symbol meanings: '@' = '>', '#' = '<', '$' = '≥', '%' = '≤', '&' = '='.\nStep 2 — each letter-code below stands for one of those symbols: 'P' → @, 'Q' → #, 'R' → $, 'S' → %, 'T' → &.\nGiven: A P B Q C R D T E\nConclusions:\nI. A > E\nII. A ≥ E",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Decode Step 2 first (letter-code → symbol-code), then Step 1 (symbol-code → relation):\nP → @ → '>'; Q → # → '<'; R → $ → '≥'; T → & → '='\nSo the statement reads: A > B < C ≥ D = E.\nStatement(s): A P B Q C R D T E\nDerived relation between A and E: A ? (cannot be determined) E.\nConclusion I (A > E): not definitely true — does not follow.\nConclusion II (A ≥ E): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 62,
    "difficulty": "Very Hard",
    "question": "Decoding is in two steps.\nStep 1 — symbol meanings: '@' = '>', '#' = '<', '$' = '≥', '%' = '≤', '&' = '='.\nStep 2 — each letter-code below stands for one of those symbols: 'P' → @, 'Q' → #, 'R' → $, 'S' → %, 'T' → &.\nGiven: F R G P H T J Q K\nConclusions:\nI. F > K\nII. F ≥ K",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Decode Step 2 first (letter-code → symbol-code), then Step 1 (symbol-code → relation):\nR → $ → '≥'; P → @ → '>'; T → & → '='; Q → # → '<'\nSo the statement reads: F ≥ G > H = J < K.\nStatement(s): F R G P H T J Q K\nDerived relation between F and K: F ? (cannot be determined) K.\nConclusion I (F > K): not definitely true — does not follow.\nConclusion II (F ≥ K): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 63,
    "difficulty": "Very Hard",
    "question": "Decoding is in two steps.\nStep 1 — symbol meanings: '@' = '>', '#' = '<', '$' = '≥', '%' = '≤', '&' = '='.\nStep 2 — each letter-code below stands for one of those symbols: 'P' → @, 'Q' → #, 'R' → $, 'S' → %, 'T' → &.\nGiven: L Q M R N P U S V\nConclusions:\nI. L > V\nII. L ≥ V",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Decode Step 2 first (letter-code → symbol-code), then Step 1 (symbol-code → relation):\nQ → # → '<'; R → $ → '≥'; P → @ → '>'; S → % → '≤'\nSo the statement reads: L < M ≥ N > U ≤ V.\nStatement(s): L Q M R N P U S V\nDerived relation between L and V: L ? (cannot be determined) V.\nConclusion I (L > V): not definitely true — does not follow.\nConclusion II (L ≥ V): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 64,
    "difficulty": "Very Hard",
    "question": "Decoding is in two steps.\nStep 1 — symbol meanings: '@' = '>', '#' = '<', '$' = '≥', '%' = '≤', '&' = '='.\nStep 2 — each letter-code below stands for one of those symbols: 'P' → @, 'Q' → #, 'R' → $, 'S' → %, 'T' → &.\nGiven: W P X T Y Q Z R A\nConclusions:\nI. W > A\nII. W ≥ A",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Decode Step 2 first (letter-code → symbol-code), then Step 1 (symbol-code → relation):\nP → @ → '>'; T → & → '='; Q → # → '<'; R → $ → '≥'\nSo the statement reads: W > X = Y < Z ≥ A.\nStatement(s): W P X T Y Q Z R A\nDerived relation between W and A: W ? (cannot be determined) A.\nConclusion I (W > A): not definitely true — does not follow.\nConclusion II (W ≥ A): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 65,
    "difficulty": "Very Hard",
    "question": "Decoding is in two steps.\nStep 1 — symbol meanings: '@' = '>', '#' = '<', '$' = '≥', '%' = '≤', '&' = '='.\nStep 2 — each letter-code below stands for one of those symbols: 'P' → @, 'Q' → #, 'R' → $, 'S' → %, 'T' → &.\nGiven: B R C Q D R E P F\nConclusions:\nI. B > F\nII. B ≥ F",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Decode Step 2 first (letter-code → symbol-code), then Step 1 (symbol-code → relation):\nR → $ → '≥'; Q → # → '<'; R → $ → '≥'; P → @ → '>'\nSo the statement reads: B ≥ C < D ≥ E > F.\nStatement(s): B R C Q D R E P F\nDerived relation between B and F: B ? (cannot be determined) F.\nConclusion I (B > F): not definitely true — does not follow.\nConclusion II (B ≥ F): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 66,
    "difficulty": "Very Hard",
    "question": "Decoding is in two steps.\nStep 1 — symbol meanings: '@' = '>', '#' = '<', '$' = '≥', '%' = '≤', '&' = '='.\nStep 2 — each letter-code below stands for one of those symbols: 'P' → @, 'Q' → #, 'R' → $, 'S' → %, 'T' → &.\nGiven: G T H P J S K Q L\nConclusions:\nI. G > L\nII. G ≥ L",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Decode Step 2 first (letter-code → symbol-code), then Step 1 (symbol-code → relation):\nT → & → '='; P → @ → '>'; S → % → '≤'; Q → # → '<'\nSo the statement reads: G = H > J ≤ K < L.\nStatement(s): G T H P J S K Q L\nDerived relation between G and L: G ? (cannot be determined) L.\nConclusion I (G > L): not definitely true — does not follow.\nConclusion II (G ≥ L): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 67,
    "difficulty": "Very Hard",
    "question": "Decoding is in two steps.\nStep 1 — symbol meanings: '@' = '>', '#' = '<', '$' = '≥', '%' = '≤', '&' = '='.\nStep 2 — each letter-code below stands for one of those symbols: 'P' → @, 'Q' → #, 'R' → $, 'S' → %, 'T' → &.\nGiven: M P N R U T V R W\nConclusions:\nI. M > W\nII. M ≥ W",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Decode Step 2 first (letter-code → symbol-code), then Step 1 (symbol-code → relation):\nP → @ → '>'; R → $ → '≥'; T → & → '='; R → $ → '≥'\nSo the statement reads: M > N ≥ U = V ≥ W.\nStatement(s): M P N R U T V R W\nDerived relation between M and W: M > W.\nConclusion I (M > W): TRUE — it follows.\nConclusion II (M ≥ W): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 68,
    "difficulty": "Very Hard",
    "question": "Decoding is in two steps.\nStep 1 — symbol meanings: '@' = '>', '#' = '<', '$' = '≥', '%' = '≤', '&' = '='.\nStep 2 — each letter-code below stands for one of those symbols: 'P' → @, 'Q' → #, 'R' → $, 'S' → %, 'T' → &.\nGiven: X Q Y T Z P A R B\nConclusions:\nI. X > B\nII. X ≥ B",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Decode Step 2 first (letter-code → symbol-code), then Step 1 (symbol-code → relation):\nQ → # → '<'; T → & → '='; P → @ → '>'; R → $ → '≥'\nSo the statement reads: X < Y = Z > A ≥ B.\nStatement(s): X Q Y T Z P A R B\nDerived relation between X and B: X ? (cannot be determined) B.\nConclusion I (X > B): not definitely true — does not follow.\nConclusion II (X ≥ B): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 69,
    "difficulty": "Very Hard",
    "question": "Decoding is in two steps.\nStep 1 — symbol meanings: '@' = '>', '#' = '<', '$' = '≥', '%' = '≤', '&' = '='.\nStep 2 — each letter-code below stands for one of those symbols: 'P' → @, 'Q' → #, 'R' → $, 'S' → %, 'T' → &.\nGiven: C R D R E Q F P G\nConclusions:\nI. C > G\nII. C ≥ G",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Decode Step 2 first (letter-code → symbol-code), then Step 1 (symbol-code → relation):\nR → $ → '≥'; R → $ → '≥'; Q → # → '<'; P → @ → '>'\nSo the statement reads: C ≥ D ≥ E < F > G.\nStatement(s): C R D R E Q F P G\nDerived relation between C and G: C ? (cannot be determined) G.\nConclusion I (C > G): not definitely true — does not follow.\nConclusion II (C ≥ G): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 70,
    "difficulty": "Very Hard",
    "question": "Decoding is in two steps.\nStep 1 — symbol meanings: '@' = '>', '#' = '<', '$' = '≥', '%' = '≤', '&' = '='.\nStep 2 — each letter-code below stands for one of those symbols: 'P' → @, 'Q' → #, 'R' → $, 'S' → %, 'T' → &.\nGiven: H P J Q K T L R M\nConclusions:\nI. H > M\nII. H ≥ M",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Decode Step 2 first (letter-code → symbol-code), then Step 1 (symbol-code → relation):\nP → @ → '>'; Q → # → '<'; T → & → '='; R → $ → '≥'\nSo the statement reads: H > J < K = L ≥ M.\nStatement(s): H P J Q K T L R M\nDerived relation between H and M: H ? (cannot be determined) M.\nConclusion I (H > M): not definitely true — does not follow.\nConclusion II (H ≥ M): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 71,
    "difficulty": "Very Hard",
    "question": "Statement I: G > H ≥ J.  Statement II: J > K ≥ L.  Statement III: L ≥ M.\nConclusions:\nI. G > M\nII. G ≥ M",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): Statement I: G > H ≥ J.  Statement II: J > K ≥ L.  Statement III: L ≥ M.\nDerived relation between G and M: G > M.\nConclusion I (G > M): TRUE — it follows.\nConclusion II (G ≥ M): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 72,
    "difficulty": "Very Hard",
    "question": "Statement I: N ≥ P > Q.  Statement II: Q ≥ R > S.  Statement III: S > T.\nConclusions:\nI. N ≥ T\nII. N = T",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): Statement I: N ≥ P > Q.  Statement II: Q ≥ R > S.  Statement III: S > T.\nDerived relation between N and T: N > T.\nConclusion I (N ≥ T): TRUE — it follows.\nConclusion II (N = T): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 73,
    "difficulty": "Very Hard",
    "question": "Statement I: U > V > W.  Statement II: W ≥ X < Y.  Statement III: Y > Z.\nConclusions:\nI. U > Z\nII. U ≥ Z",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 3,
    "explanation": "Statement(s): Statement I: U > V > W.  Statement II: W ≥ X < Y.  Statement III: Y > Z.\nDerived relation between U and Z: U ? (cannot be determined) Z.\nConclusion I (U > Z): not definitely true — does not follow.\nConclusion II (U ≥ Z): not definitely true — does not follow.\nResult: Neither I nor II follows."
  },
  {
    "id": 74,
    "difficulty": "Very Hard",
    "question": "Statement I: A ≥ B ≥ C.  Statement II: C > D > E.  Statement III: E ≥ F.\nConclusions:\nI. A > F\nII. A ≥ F",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): Statement I: A ≥ B ≥ C.  Statement II: C > D > E.  Statement III: E ≥ F.\nDerived relation between A and F: A > F.\nConclusion I (A > F): TRUE — it follows.\nConclusion II (A ≥ F): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 75,
    "difficulty": "Very Hard",
    "question": "Statement I: G > H ≥ J.  Statement II: J > K > L.  Statement III: L ≥ M.\nConclusions:\nI. H > L\nII. H ≥ L",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): Statement I: G > H ≥ J.  Statement II: J > K > L.  Statement III: L ≥ M.\nDerived relation between H and L: H > L.\nConclusion I (H > L): TRUE — it follows.\nConclusion II (H ≥ L): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 76,
    "difficulty": "Very Hard",
    "question": "Statement I: N ≥ P > Q.  Statement II: Q < R ≥ S.  Statement III: S > T.\nConclusions:\nI. N > T\nII. N ≤ T",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 2,
    "explanation": "Statement(s): Statement I: N ≥ P > Q.  Statement II: Q < R ≥ S.  Statement III: S > T.\nDerived relation between N and T: N ? (cannot be determined) T.\nConclusion I (N > T): not definitely true — does not follow.\nConclusion II (N ≤ T): not definitely true — does not follow.\nResult: Either I or II follows."
  },
  {
    "id": 77,
    "difficulty": "Very Hard",
    "question": "Statement I: U > V > W.  Statement II: W ≥ X > Y.  Statement III: Y > Z.\nConclusions:\nI. U ≥ Z\nII. Z ≥ U",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): Statement I: U > V > W.  Statement II: W ≥ X > Y.  Statement III: Y > Z.\nDerived relation between U and Z: U > Z.\nConclusion I (U ≥ Z): TRUE — it follows.\nDerived relation between Z and U: Z < U.\nConclusion II (Z ≥ U): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 78,
    "difficulty": "Very Hard",
    "question": "Statement I: A ≥ B ≥ C.  Statement II: C ≥ D > E.  Statement III: E > F.\nConclusions:\nI. A ≥ F\nII. A > F",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): Statement I: A ≥ B ≥ C.  Statement II: C ≥ D > E.  Statement III: E > F.\nDerived relation between A and F: A > F.\nConclusion I (A ≥ F): TRUE — it follows.\nConclusion II (A > F): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 79,
    "difficulty": "Very Hard",
    "question": "Statement I: G > H ≥ J.  Statement II: J ≥ K ≥ L.  Statement III: L ≥ M.\nConclusions:\nI. G ≥ K\nII. K ≥ G",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 0,
    "explanation": "Statement(s): Statement I: G > H ≥ J.  Statement II: J ≥ K ≥ L.  Statement III: L ≥ M.\nDerived relation between G and K: G > K.\nConclusion I (G ≥ K): TRUE — it follows.\nDerived relation between K and G: K < G.\nConclusion II (K ≥ G): not definitely true — does not follow.\nResult: Only conclusion I follows."
  },
  {
    "id": 80,
    "difficulty": "Very Hard",
    "question": "Statement I: N ≥ P > Q.  Statement II: Q > R > S.  Statement III: S ≥ T.\nConclusions:\nI. Q > T\nII. Q ≥ T",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Statement(s): Statement I: N ≥ P > Q.  Statement II: Q > R > S.  Statement III: S ≥ T.\nDerived relation between Q and T: Q > T.\nConclusion I (Q > T): TRUE — it follows.\nConclusion II (Q ≥ T): TRUE — it follows.\nResult: Both I and II follow."
  },
  {
    "id": 81,
    "difficulty": "Very Hard",
    "question": "Statements: L > M > N ≥ P > Q\nConclusions:\nI. L ≥ Q\nII. L ≥ N\nIII. M ≥ Q\n\nWhich of the conclusions follow?",
    "options": [
      "All three conclusions follow",
      "None of the conclusions follow",
      "Only conclusion I follows",
      "Only conclusion II follows"
    ],
    "correct": 0,
    "explanation": "Chain: L > M > N ≥ P > Q\nI. L ≥ Q → follows.\nII. L ≥ N → follows.\nIII. M ≥ Q → follows.\nResult: All three conclusions follow."
  },
  {
    "id": 82,
    "difficulty": "Very Hard",
    "question": "Statements: R > S < T ≥ U > V\nConclusions:\nI. R ≥ V\nII. R ≥ T\nIII. S ≥ V\n\nWhich of the conclusions follow?",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Only conclusion III follows",
      "None of the conclusions follow"
    ],
    "correct": 3,
    "explanation": "Chain: R > S < T ≥ U > V\nI. R ≥ V → does not follow.\nII. R ≥ T → does not follow.\nIII. S ≥ V → does not follow.\nResult: None of the conclusions follow."
  },
  {
    "id": 83,
    "difficulty": "Very Hard",
    "question": "Statements: W ≥ X > Y < Z ≥ A\nConclusions:\nI. W ≥ A\nII. W ≥ Y\nIII. X ≥ A\n\nWhich of the conclusions follow?",
    "options": [
      "Only conclusion III follows",
      "Only conclusions I and II follow",
      "Only conclusion II follows",
      "Only conclusion I follows"
    ],
    "correct": 2,
    "explanation": "Chain: W ≥ X > Y < Z ≥ A\nI. W ≥ A → does not follow.\nII. W ≥ Y → follows.\nIII. X ≥ A → does not follow.\nResult: Only conclusion II follows."
  },
  {
    "id": 84,
    "difficulty": "Very Hard",
    "question": "Statements: B ≥ C ≥ D ≥ E ≥ F\nConclusions:\nI. B ≥ F\nII. B > D\nIII. C ≥ F\n\nWhich of the conclusions follow?",
    "options": [
      "Only conclusions I and II follow",
      "Only conclusions I and III follow",
      "Only conclusion II follows",
      "Only conclusion III follows"
    ],
    "correct": 1,
    "explanation": "Chain: B ≥ C ≥ D ≥ E ≥ F\nI. B ≥ F → follows.\nII. B > D → does not follow.\nIII. C ≥ F → follows.\nResult: Only conclusions I and III follow."
  },
  {
    "id": 85,
    "difficulty": "Very Hard",
    "question": "Statements: G > H ≥ J > K ≥ L\nConclusions:\nI. G > L\nII. G ≥ J\nIII. L < G\n\nWhich of the conclusions follow?",
    "options": [
      "All three conclusions follow",
      "Only conclusions I and II follow",
      "Only conclusions I and III follow",
      "Only conclusions II and III follow"
    ],
    "correct": 0,
    "explanation": "Chain: G > H ≥ J > K ≥ L\nI. G > L → follows.\nII. G ≥ J → follows.\nIII. L < G → follows.\nResult: All three conclusions follow."
  },
  {
    "id": 86,
    "difficulty": "Very Hard",
    "question": "Statements: M < N ≥ P > Q ≥ R\nConclusions:\nI. M ≥ R\nII. M ≤ P\nIII. N ≥ R\n\nWhich of the conclusions follow?",
    "options": [
      "Only conclusions I and III follow",
      "Only conclusions II and III follow",
      "All three conclusions follow",
      "Only conclusion III follows"
    ],
    "correct": 3,
    "explanation": "Chain: M < N ≥ P > Q ≥ R\nI. M ≥ R → does not follow.\nII. M ≤ P → does not follow.\nIII. N ≥ R → follows.\nResult: Only conclusion III follows."
  },
  {
    "id": 87,
    "difficulty": "Very Hard",
    "question": "Statements: S > T > U > V > W\nConclusions:\nI. S ≥ W\nII. S ≥ U\nIII. U ≥ W\n\nWhich of the conclusions follow?",
    "options": [
      "None of the conclusions follow",
      "Only conclusion I follows",
      "All three conclusions follow",
      "Only conclusions II and III follow"
    ],
    "correct": 2,
    "explanation": "Chain: S > T > U > V > W\nI. S ≥ W → follows.\nII. S ≥ U → follows.\nIII. U ≥ W → follows.\nResult: All three conclusions follow."
  },
  {
    "id": 88,
    "difficulty": "Very Hard",
    "question": "Statements: X ≥ Y < Z ≥ A > B\nConclusions:\nI. X ≥ B\nII. X ≥ Z\nIII. Y ≥ B\n\nWhich of the conclusions follow?",
    "options": [
      "Only conclusion II follows",
      "None of the conclusions follow",
      "All three conclusions follow",
      "Only conclusion I follows"
    ],
    "correct": 1,
    "explanation": "Chain: X ≥ Y < Z ≥ A > B\nI. X ≥ B → does not follow.\nII. X ≥ Z → does not follow.\nIII. Y ≥ B → does not follow.\nResult: None of the conclusions follow."
  },
  {
    "id": 89,
    "difficulty": "Very Hard",
    "question": "Statements: C > D ≥ E ≥ F < G\nConclusions:\nI. C ≥ F\nII. C ≥ E\nIII. F ≥ G\n\nWhich of the conclusions follow?",
    "options": [
      "Only conclusions I and II follow",
      "None of the conclusions follow",
      "Only conclusion I follows",
      "Only conclusion II follows"
    ],
    "correct": 0,
    "explanation": "Chain: C > D ≥ E ≥ F < G\nI. C ≥ F → follows.\nII. C ≥ E → follows.\nIII. F ≥ G → does not follow.\nResult: Only conclusions I and II follow."
  },
  {
    "id": 90,
    "difficulty": "Very Hard",
    "question": "Statements: H ≥ J ≥ K > L ≥ M\nConclusions:\nI. H ≥ M\nII. M > H\nIII. J ≥ L\n\nWhich of the conclusions follow?",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Only conclusion III follows",
      "Only conclusions I and III follow"
    ],
    "correct": 3,
    "explanation": "Chain: H ≥ J ≥ K > L ≥ M\nI. H ≥ M → follows.\nII. M > H → does not follow.\nIII. J ≥ L → follows.\nResult: Only conclusions I and III follow."
  },
  {
    "id": 91,
    "difficulty": "Very Hard",
    "question": "Among the exam scores of six students — S, T, U, V, W and X — it is found that S > T ≥ U > V ≥ W > X (using the standard symbols for \"greater than\" and \"greater than or equal to\").\nConclusions:\nI. S > X\nII. U ≥ X",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Chain derived from the passage: S > T ≥ U > V ≥ W > X.\nDerived relation S vs X: >. Conclusion I (S > X): follows.\nDerived relation U vs X: >. Conclusion II (U ≥ X): follows.\nResult: Both I and II follow."
  },
  {
    "id": 92,
    "difficulty": "Very Hard",
    "question": "Among the salaries of six employees — Y, Z, A, B, C and D — it is found that Y ≥ Z ≥ A ≥ B ≥ C ≥ D (using the standard symbols for \"greater than\" and \"greater than or equal to\").\nConclusions:\nI. Y > D\nII. Y ≥ D",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 1,
    "explanation": "Chain derived from the passage: Y ≥ Z ≥ A ≥ B ≥ C ≥ D.\nDerived relation Y vs D: ≥. Conclusion I (Y > D): does not follow.\nDerived relation Y vs D: ≥. Conclusion II (Y ≥ D): follows.\nResult: Only conclusion II follows."
  },
  {
    "id": 93,
    "difficulty": "Very Hard",
    "question": "Among the heights of six towers — E, F, G, H, J and K — it is found that E > F > G ≥ H ≥ J > K (using the standard symbols for \"greater than\" and \"greater than or equal to\").\nConclusions:\nI. E > K\nII. H ≥ K",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Chain derived from the passage: E > F > G ≥ H ≥ J > K.\nDerived relation E vs K: >. Conclusion I (E > K): follows.\nDerived relation H vs K: >. Conclusion II (H ≥ K): follows.\nResult: Both I and II follow."
  },
  {
    "id": 94,
    "difficulty": "Very Hard",
    "question": "Among the weights of six parcels — L, M, N, P, Q and R — it is found that L ≥ M ≥ N ≥ P ≥ Q ≥ R (using the standard symbols for \"greater than\" and \"greater than or equal to\").\nConclusions:\nI. L > R\nII. Q ≥ R",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 1,
    "explanation": "Chain derived from the passage: L ≥ M ≥ N ≥ P ≥ Q ≥ R.\nDerived relation L vs R: ≥. Conclusion I (L > R): does not follow.\nDerived relation Q vs R: ≥. Conclusion II (Q ≥ R): follows.\nResult: Only conclusion II follows."
  },
  {
    "id": 95,
    "difficulty": "Very Hard",
    "question": "Among the prices of six products — S, T, U, V, W and X — it is found that S > T ≥ U ≥ V > W > X (using the standard symbols for \"greater than\" and \"greater than or equal to\").\nConclusions:\nI. S > X\nII. T ≥ X",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Chain derived from the passage: S > T ≥ U ≥ V > W > X.\nDerived relation S vs X: >. Conclusion I (S > X): follows.\nDerived relation T vs X: >. Conclusion II (T ≥ X): follows.\nResult: Both I and II follow."
  },
  {
    "id": 96,
    "difficulty": "Very Hard",
    "question": "Among the speeds of six vehicles — Y, Z, A, B, C and D — it is found that Y ≥ Z > A > B ≥ C ≥ D (using the standard symbols for \"greater than\" and \"greater than or equal to\").\nConclusions:\nI. Y > D\nII. Y ≥ D",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Chain derived from the passage: Y ≥ Z > A > B ≥ C ≥ D.\nDerived relation Y vs D: >. Conclusion I (Y > D): follows.\nDerived relation Y vs D: >. Conclusion II (Y ≥ D): follows.\nResult: Both I and II follow."
  },
  {
    "id": 97,
    "difficulty": "Very Hard",
    "question": "Among the marks of six candidates — E, F, G, H, J and K — it is found that E ≥ F ≥ G ≥ H ≥ J ≥ K (using the standard symbols for \"greater than\" and \"greater than or equal to\").\nConclusions:\nI. E > K\nII. H ≥ K",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 1,
    "explanation": "Chain derived from the passage: E ≥ F ≥ G ≥ H ≥ J ≥ K.\nDerived relation E vs K: ≥. Conclusion I (E > K): does not follow.\nDerived relation H vs K: ≥. Conclusion II (H ≥ K): follows.\nResult: Only conclusion II follows."
  },
  {
    "id": 98,
    "difficulty": "Very Hard",
    "question": "Among the populations of six towns — L, M, N, P, Q and R — it is found that L ≥ M ≥ N ≥ P > Q > R (using the standard symbols for \"greater than\" and \"greater than or equal to\").\nConclusions:\nI. L > R\nII. N ≥ R",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Chain derived from the passage: L ≥ M ≥ N ≥ P > Q > R.\nDerived relation L vs R: >. Conclusion I (L > R): follows.\nDerived relation N vs R: >. Conclusion II (N ≥ R): follows.\nResult: Both I and II follow."
  },
  {
    "id": 99,
    "difficulty": "Very Hard",
    "question": "Among the temperatures of six cities — S, T, U, V, W and X — it is found that S > T ≥ U > V > W ≥ X (using the standard symbols for \"greater than\" and \"greater than or equal to\").\nConclusions:\nI. S > X\nII. W ≥ X",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Chain derived from the passage: S > T ≥ U > V > W ≥ X.\nDerived relation S vs X: >. Conclusion I (S > X): follows.\nDerived relation W vs X: ≥. Conclusion II (W ≥ X): follows.\nResult: Both I and II follow."
  },
  {
    "id": 100,
    "difficulty": "Very Hard",
    "question": "Among the ranks (rank value, lower number = better) of six athletes — Y, Z, A, B, C and D — it is found that Y ≥ Z > A ≥ B ≥ C > D (using the standard symbols for \"greater than\" and \"greater than or equal to\").\nConclusions:\nI. Y > D\nII. Z ≥ D",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows",
      "Both I and II follow"
    ],
    "correct": 4,
    "explanation": "Chain derived from the passage: Y ≥ Z > A ≥ B ≥ C > D.\nDerived relation Y vs D: >. Conclusion I (Y > D): follows.\nDerived relation Z vs D: >. Conclusion II (Z ≥ D): follows.\nResult: Both I and II follow."
  }
];
