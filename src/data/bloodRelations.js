export const theory = [
  {
    title: "Basic Family Relationships",
    content: `Blood Relations questions test your ability to **trace family connections** using a small set of core relationships.

**Core relations:**
- Father / Mother → Parents
- Son / Daughter → Children
- Brother / Sister → Siblings (same parents)

**Example:** If Raj is the son of Suresh, then Suresh is Raj's father, and Raj is Suresh's son.

**Exam tip:** Always identify the gender of each person mentioned (male: father, brother, son, husband, uncle; female: mother, sister, daughter, wife, aunt) — gender is the #1 source of silly mistakes in these questions.`
  },
  {
    title: "Extended Relations (Uncle, Aunt, Nephew, Niece, Cousin)",
    content: `Extended relations go **one level beyond the immediate family**, usually through a parent's sibling.

- **Uncle:** Father's brother OR Mother's brother OR Aunt's husband
- **Aunt:** Father's sister OR Mother's sister OR Uncle's wife
- **Nephew:** Brother's son OR Sister's son
- **Niece:** Brother's daughter OR Sister's daughter
- **Cousin:** Uncle's/Aunt's son or daughter (child of your parent's sibling)

**Example:** Father's brother's son = Cousin. Mother's sister's daughter = Cousin.

**Exam tip:** "Cousin" has no gender in English (male or female), but many exams still expect you to determine sex from context clues like "he"/"she" in the question.`
  },
  {
    title: "In-Law Relations",
    content: `In-law relations arise **through marriage**, not blood — but exams treat them exactly like blood relations for solving purposes.

- **Father-in-law:** Spouse's father
- **Mother-in-law:** Spouse's mother
- **Son-in-law:** Daughter's husband
- **Daughter-in-law:** Son's wife
- **Brother-in-law:** Spouse's brother OR Sister's husband
- **Sister-in-law:** Spouse's sister OR Brother's wife

**Example:** Amit's wife's brother = Amit's Brother-in-law. Amit's sister's husband = also Amit's Brother-in-law.

**Exam tip:** "Brother-in-law" and "Sister-in-law" each have TWO possible sources (spouse's sibling, or sibling's spouse) — check both when working backward from an answer choice.`
  },
  {
    title: "Grandparent / Grandchild Relations",
    content: `These relations skip **one full generation**.

- **Grandfather:** Father's father OR Mother's father
- **Grandmother:** Father's mother OR Mother's mother
- **Grandson:** Son's son OR Daughter's son
- **Granddaughter:** Son's daughter OR Daughter's daughter
- **Great-grandfather/mother:** One generation beyond grandparent (grandfather's father, etc.)

**Paternal vs Maternal:** Father's parents = Paternal grandparents. Mother's parents = Maternal grandparents.

**Exam tip:** When a question says "grandfather" without specifying paternal/maternal, and both are mentioned in the passage, read carefully to identify which side is being referred to — this is a common trap in Medium/Hard questions.`
  },
  {
    title: "Generation Mapping Technique (Family Tree Method)",
    content: `The single most reliable method for Blood Relations: **draw a simple family tree** instead of tracking relations mentally.

**How to draw:**
1. Place each generation on its own horizontal row (Grandparents on top, then Parents, then Children).
2. Use "=" or a horizontal line to connect married couples.
3. Use a vertical line down to connect parents to their children.
4. Mark males with a small "M" or square, females with "F" or circle (optional, but helpful).

**Example:** "A is B's father. B is C's husband. C is D's mother."
Row 1: A
Row 2: B (=) C
Row 3: D

Now A→B is father-son; B→C is husband-wife; C→D is mother-child. From the tree, A is D's grandfather instantly.

**Exam tip:** Even in your head, mentally "place" each person on a generation level as you read — this prevents the most common error of confusing generations.`
  },
  {
    title: "Blood Relations vs Non-Blood (In-Law) Relations",
    content: `It's important to distinguish **true blood relatives** (share ancestry/genes) from **relatives by marriage** (in-laws).

**Blood relations:** Father, Mother, Son, Daughter, Brother, Sister, Grandparents, Grandchildren, Uncle/Aunt (by blood), Nephew/Niece (by blood), Cousin.

**Non-blood (in-law) relations:** Husband, Wife, Father-in-law, Mother-in-law, Son-in-law, Daughter-in-law, Brother-in-law, Sister-in-law, Uncle/Aunt (by marriage, e.g., mother's brother's wife).

**Why it matters:** Some questions specifically ask "How many of the mentioned people are BLOOD relatives of X?" — you must correctly exclude spouses and in-laws from the count.

**Exam tip:** A person's spouse is NEVER a blood relative, no matter how closely connected the family tree looks.`
  },
  {
    title: "Coded Blood Relations",
    content: `In this type, relationships are represented using **symbols or operators** (+, -, ×, ÷, @, #, *, etc.) instead of plain words, and you must decode a chain expression.

**Example rule set:** "A + B" means A is the father of B; "A − B" means A is the mother of B; "A × B" means A is the brother of B.

**Solving expression "P + Q − R":**
P + Q → P is father of Q.
Q − R → Q is mother of R.
So P is Q's father, and Q is R's mother → **P is R's grandfather.**

**Exam tip:** Solve coded expressions strictly **left to right**, resolving one symbol at a time and carrying forward the relationship, exactly like a family tree chain.`
  },
  {
    title: "Pointing-to-a-Person Type Problems",
    content: `These questions involve someone **pointing at a photograph or person** and describing a relationship, often with a twist like "only son," "only daughter," or "not my brother."

**Classic trick — "only child" clues:** If a person says "He is the son of my mother's only son" and the speaker states they have no other brothers, then "mother's only son" = the speaker himself (if male) or must be someone else (if the speaker is female, since a female cannot be her mother's "son").

**Example:** Priya (female) says, "He is the son of my father's only daughter." Since Priya is female and there's no mention of another sister, "father's only daughter" = Priya herself. So "he" is Priya's own son.

**Exam tip:** Always check the speaker's own gender against the phrase used ("only son" vs "only daughter") — this single check resolves most pointing-type puzzles instantly.`
  },
  {
    title: "Mixed Blood Relation Chains (Multi-Step)",
    content: `Harder questions chain **3 or more relationships** together (e.g., "father's sister's husband's son").

**Method — resolve one step at a time:**
"Father's sister's husband's son" for Rahul:
Step 1: Father's sister = Rahul's Aunt (Bua)
Step 2: Aunt's husband = Rahul's Uncle (by marriage, Fufa)
Step 3: Uncle's son = Rahul's **Cousin**

**Exam tip:** Never try to jump to the final answer in one leap. Write out each intermediate relation on paper (or mentally label each person A, B, C...) — this eliminates careless errors in chains of 3+ steps.`
  },
  {
    title: "Key Phrases and Their Meanings",
    content: `Certain recurring phrases have fixed logical meanings that you should memorize:

- **"Only son of"** → The single male child of that parent (no brothers).
- **"Only daughter of"** → The single female child of that parent (no sisters).
- **"Only child of"** → No siblings of either gender.
- **"None other than"** → Confirms identity — the person described IS a specific already-named person.
- **"Not related to"** → Explicitly rules out a blood/marriage connection — used to eliminate false options.
- **"Same parents"** → Confirms full siblings (as opposed to step-siblings or cousins).

**Exam tip:** Underline these phrases the moment you spot them in a question — they usually hold the single key fact needed to collapse a long chain into a simple relation.`
  },
  {
    title: "Reverse Relations (How Would B Address A?)",
    content: `Some questions give the relation from A's perspective and ask you to state it from B's perspective — the **reverse relation**.

**Common reverse pairs:**
- Father ↔ Son/Daughter
- Uncle ↔ Nephew/Niece
- Grandfather ↔ Grandson/Granddaughter
- Brother-in-law ↔ Sister-in-law/Brother-in-law
- Father-in-law ↔ Son-in-law/Daughter-in-law

**Example:** "Rahul calls Sunita's father 'Grandfather.'" This means Sunita's father is Rahul's grandfather, so Sunita is a child of Rahul's parent's generation... work out that Sunita is Rahul's aunt, meaning Sunita would call Rahul her **nephew**.

**Exam tip:** Always convert the question to "who is related to whom, and how" first, then flip the relation using the standard reverse-pair table above.`
  }
];

export const formulas = [
  { name: "Father's father", formula: "= Grandfather", note: "Applies whether through father or mother's side" },
  { name: "Mother's mother", formula: "= Grandmother", note: "Maternal side grandmother" },
  { name: "Father's brother", formula: "= Uncle (Chacha/Tau)", note: "Paternal uncle by blood" },
  { name: "Mother's brother", formula: "= Maternal Uncle (Mama)", note: "Distinct term in Indian context, but 'Uncle' in English MCQs" },
  { name: "Father's sister", formula: "= Aunt (Bua)", note: "Paternal aunt by blood" },
  { name: "Mother's sister", formula: "= Aunt (Mausi)", note: "Maternal aunt by blood" },
  { name: "Son's wife", formula: "= Daughter-in-law", note: "Non-blood relation" },
  { name: "Daughter's husband", formula: "= Son-in-law", note: "Non-blood relation" },
  { name: "Brother's wife", formula: "= Sister-in-law", note: "Non-blood relation" },
  { name: "Sister's husband", formula: "= Brother-in-law", note: "Non-blood relation" },
  { name: "Wife's father / Husband's father", formula: "= Father-in-law", note: "Non-blood relation" },
  { name: "Wife's mother / Husband's mother", formula: "= Mother-in-law", note: "Non-blood relation" },
  { name: "Brother's son / Sister's son", formula: "= Nephew", note: "Blood relation, one generation down, sideways" },
  { name: "Brother's daughter / Sister's daughter", formula: "= Niece", note: "Blood relation, one generation down, sideways" },
  { name: "Uncle's/Aunt's child", formula: "= Cousin", note: "No gender distinction in English" },
  { name: "Son's son / Daughter's son", formula: "= Grandson", note: "Two generations down" },
  { name: "Son's daughter / Daughter's daughter", formula: "= Granddaughter", note: "Two generations down" },
  { name: "Grandfather's only son (no other sons)", formula: "= My Father", note: "Classic 'only son' trick — eliminates the uncle possibility" },
  { name: "Father's only son (speaker is male)", formula: "= The speaker himself", note: "Used in pointing-type puzzles when speaker has no brothers" },
  { name: "Mother's only daughter (speaker is female)", formula: "= The speaker herself", note: "Used in pointing-type puzzles when speaker has no sisters" },
  { name: "Father's wife's son (not the speaker)", formula: "= Brother", note: "'Father's wife' = Mother; her son ≠ speaker → Brother" },
  { name: "Husband's brother's wife", formula: "= Sister-in-law (Jethani/Devrani)", note: "Non-blood, sideways in-law chain" },
  { name: "Wife's sister's husband", formula: "= Brother-in-law (co-brother)", note: "Non-blood, sideways in-law chain" },
  { name: "Coded relation solving order", formula: "Resolve left to right, one symbol at a time", note: "Carry forward the relationship like a mini family tree" },
  { name: "Generation counting rule", formula: "Same row = same generation", note: "Siblings & cousins share a row; parents/children are adjacent rows" },
  { name: "Blood relation exclusion rule", formula: "Spouse is NEVER a blood relative", note: "Used in 'how many are blood relatives' counting questions" }
];

export const sampleQuestions = [
  {
    id: 1,
    difficulty: "Easy",
    question: "Pointing to a photograph, Raj said, 'She is the daughter of my grandfather's only son.' Raj has no uncles. How is she related to Raj?",
    solution: `Raj's grandfather's only son — since Raj has no uncles, the "only son" of the grandfather must be Raj's own father.

So: Grandfather's only son = **Raj's father**
The woman in the photo = **Father's daughter**

Father's daughter (assuming she is not Raj himself, since Raj said "she") = **Raj's sister**

**Answer: Sister**`,
    answer: "Sister"
  },
  {
    id: 2,
    difficulty: "Easy",
    question: "Priya introduced Rahul as, 'the son of my father's only daughter.' Priya has no sisters. How is Rahul related to Priya?",
    solution: `Priya's father's only daughter — since Priya has no sisters, she herself is the only daughter of her father.

So: Father's only daughter = **Priya herself**
Rahul = "the son of [Priya]" = **Priya's son**

**Answer: Son**`,
    answer: "Son"
  },
  {
    id: 3,
    difficulty: "Medium",
    question: "A is the brother of B. B is the sister of C. C is the son of D. How is A related to D?",
    solution: `Step 1: A is the brother of B → A and B are siblings (children of the same parents).
Step 2: B is the sister of C → B and C are also siblings, so A, B, and C are all siblings.
Step 3: C is the son of D → D is a parent of C, and therefore of A and B too (same parents).

Since A is male (brother), A is D's **son**.

**Answer: Son**`,
    answer: "Son"
  },
  {
    id: 4,
    difficulty: "Medium",
    question: "If A + B means 'A is the father of B', and B − C means 'B is the mother of C', how is A related to C in the expression A + B − C?",
    solution: `Decode step by step:
A + B → A is the **father** of B.
B − C → B is the **mother** of C.

So A is B's father, and B is C's mother → A is one generation above B, and B is one generation above C.

A is therefore C's **grandfather** (specifically, the maternal grandfather, since C's mother's father is A).

**Answer: Grandfather**`,
    answer: "Grandfather"
  },
  {
    id: 5,
    difficulty: "Hard",
    question: "Pointing to a man, Meena said, 'His mother is the only daughter of my mother.' Meena has no sisters. How is the man related to Meena?",
    solution: `"The only daughter of my mother" — since Meena has no sisters, SHE is the only daughter of her mother.

So: "My mother's only daughter" = **Meena herself**
The man's mother = Meena → the man is **Meena's son**.

**Answer: Son**`,
    answer: "Son"
  },
  {
    id: 6,
    difficulty: "Hard",
    question: "Study the statements: (i) A is the husband of B. (ii) C is the son of A. (iii) D is the sister of C. (iv) B is the mother of D. Which of these is TRUE: 'D is A's daughter'?",
    solution: `Step 1: A is B's husband → A and B are a married couple.
Step 2: C is A's son → C is a child of A (and B, since they are married).
Step 3: D is C's sister → D is also a child of A and B.
Step 4: B is D's mother → confirms D is a child of B, consistent with Step 3.

Since D is a child of both A and B, and D is described as C's "sister" (female), D is indeed **A's daughter**.

**Answer: True — D is A's daughter**`,
    answer: "True — D is A's daughter"
  },
  {
    id: 7,
    difficulty: "Hard",
    question: "Ramesh has two children: Suresh and Geeta. Suresh is married to Meena and has a son Rahul. Geeta is married to Ashok. How is Meena related to Ashok?",
    solution: `Family tree:
Ramesh → children: Suresh, Geeta
Suresh married Meena → their son is Rahul
Geeta married Ashok

Suresh and Geeta are siblings (both children of Ramesh). Meena is Suresh's wife, so Meena is Geeta's **sister-in-law** — and Ashok is Geeta's husband.

So Meena (Geeta's sister-in-law) and Ashok (Geeta's husband) are connected only through Geeta — they are **brother-in-law and sister-in-law** to each other (Meena is Ashok's sister-in-law, i.e., his wife's brother's wife).

**Answer: Sister-in-law (Meena is Ashok's wife's brother's wife)**`,
    answer: "Sister-in-law"
  },
  {
    id: 8,
    difficulty: "Very Hard",
    question: "In a family: A is the father of B and C. B is married to D. D is the mother of E. C is unmarried. E's father is B. How is A related to E?",
    solution: `Step 1: A is the father of B and C → A is one generation above B and C.
Step 2: B is married to D.
Step 3: D is the mother of E, and E's father is B → confirming B and D are E's parents.

So A (father of B) → B (father of E) → E.

A is B's father, and B is E's father → A is **E's grandfather**.

**Answer: Grandfather**`,
    answer: "Grandfather"
  },
  {
    id: 9,
    difficulty: "Very Hard",
    question: "Study: Vikram's father Suresh has one brother, Ramesh, and one sister, Geeta. Ramesh is married to Kavita, and they have a daughter Neha. How is Neha related to Vikram?",
    solution: `Family tree:
Grandparents → children: Suresh (Vikram's father), Ramesh, Geeta
Ramesh married Kavita → daughter Neha

Suresh and Ramesh are brothers. Vikram is Suresh's son. Neha is Ramesh's daughter.

Since Vikram's father (Suresh) and Neha's father (Ramesh) are brothers, Vikram and Neha are children of siblings → they are **cousins**.

**Answer: Cousin**`,
    answer: "Cousin"
  }
];

export const easyMcqQuestions = [
  { id: 1, difficulty: "Easy", question: "Raj is the father of Priya. How is Priya related to Raj?", options: ["Daughter","Aunt","Sister","Mother"], correct: 0, explanation: "Raj → father of → Priya. So Priya is Raj's Daughter." },
  { id: 2, difficulty: "Medium", question: "Rahul's father's brother's son is Deepak. How is Deepak related to Rahul?", options: ["Nephew","Cousin","Brother","Uncle"], correct: 1, explanation: "Father's brother = Uncle. Uncle's son = Cousin. So Deepak is Rahul's Cousin." },
  { id: 3, difficulty: "Medium", question: "Sita's mother's sister's daughter is Meena. How is Meena related to Sita?", options: ["Niece","Aunt","Cousin","Sister"], correct: 2, explanation: "Mother's sister = Aunt. Aunt's daughter = Cousin. So Meena is Sita's Cousin." },
  { id: 4, difficulty: "Medium", question: "Vikram's father's sister's husband is Sanjay. How is Sanjay related to Vikram?", options: ["Father-in-law","Cousin","Brother","Uncle"], correct: 3, explanation: "Father's sister = Aunt (Bua). Aunt's husband = Uncle (by marriage). So Sanjay is Vikram's Uncle." },
  { id: 5, difficulty: "Easy", question: "Amit is the brother of Sita. How is Sita related to Amit?", options: ["Sister","Wife","Aunt","Mother"], correct: 0, explanation: "Amit → brother of → Sita. So Sita is Amit's Sister." },
  { id: 6, difficulty: "Medium", question: "Kavita's mother's brother's wife is Rita. How is Rita related to Kavita?", options: ["Sister-in-law","Aunt (by marriage)","Grandmother","Mother"], correct: 1, explanation: "Mother's brother = Maternal Uncle. Uncle's wife = Aunt (by marriage, Mami). So Rita is Kavita's Aunt." },
  { id: 7, difficulty: "Medium", question: "Amit's son's daughter is Pooja. How is Pooja related to Amit?", options: ["Niece","Daughter","Granddaughter","Cousin"], correct: 2, explanation: "Son's daughter = Granddaughter. So Pooja is Amit's Granddaughter." },
  { id: 8, difficulty: "Medium", question: "Lata's daughter's son is Arjun. How is Arjun related to Lata?", options: ["Nephew","Son","Grandfather","Grandson"], correct: 3, explanation: "Daughter's son = Grandson. So Arjun is Lata's Grandson." },
  { id: 9, difficulty: "Medium", question: "Suresh's brother's daughter is Radha. How is Radha related to Suresh?", options: ["Niece","Daughter","Sister","Cousin"], correct: 0, explanation: "Brother's daughter = Niece. So Radha is Suresh's Niece." },
  { id: 10, difficulty: "Medium", question: "Geeta's sister's son is Manoj. How is Manoj related to Geeta?", options: ["Brother","Nephew","Son","Cousin"], correct: 1, explanation: "Sister's son = Nephew. So Manoj is Geeta's Nephew." },
  { id: 11, difficulty: "Easy", question: "Vikram is the husband of Kavita. How is Kavita related to Vikram?", options: ["Sister","Daughter","Wife","Mother"], correct: 2, explanation: "Vikram → husband of → Kavita. So Kavita is Vikram's Wife." },
  { id: 12, difficulty: "Medium", question: "Anita's husband's brother is Ravi. How is Ravi related to Anita?", options: ["Uncle","Father-in-law","Cousin","Brother-in-law"], correct: 3, explanation: "Husband's brother = Brother-in-law (Devar). So Ravi is Anita's Brother-in-law." },
  { id: 13, difficulty: "Medium", question: "Rahul's wife's sister is Kavita. How is Kavita related to Rahul?", options: ["Sister-in-law","Niece","Mother-in-law","Cousin"], correct: 0, explanation: "Wife's sister = Sister-in-law (Saali). So Kavita is Rahul's Sister-in-law." },
  { id: 14, difficulty: "Easy", question: "Raj's father's father is Mohan. How is Mohan related to Raj?", options: ["Father","Grandfather","Cousin","Uncle"], correct: 1, explanation: "Father's father = Grandfather. So Mohan is Raj's Grandfather." },
  { id: 15, difficulty: "Medium", question: "Raj's father's father's son, who is not Raj's father, is Suresh. How is Suresh related to Raj?", options: ["Cousin","Brother","Uncle","Grandfather"], correct: 2, explanation: "Grandfather's son who isn't Raj's father is his father's brother = Raj's Uncle." },
  { id: 16, difficulty: "Medium", question: "Priya's mother's father's daughter, who is not Priya's mother, is Rekha. How is Rekha related to Priya?", options: ["Cousin","Grandmother","Sister","Aunt (Mausi)"], correct: 3, explanation: "Maternal grandfather's daughter (other than mother) = mother's sister = Priya's Aunt (Mausi)." },
  { id: 17, difficulty: "Easy", question: "Priya's mother's mother is Lata. How is Lata related to Priya?", options: ["Grandmother","Mother","Cousin","Aunt"], correct: 0, explanation: "Mother's mother = Grandmother. So Lata is Priya's Grandmother." },
  { id: 18, difficulty: "Medium", question: "Amit's father's sister's son is Deepak. How is Deepak related to Amit?", options: ["Uncle","Cousin","Brother","Nephew"], correct: 1, explanation: "Father's sister = Aunt. Aunt's son = Cousin. So Deepak is Amit's Cousin." },
  { id: 19, difficulty: "Medium", question: "Sita's mother's brother's daughter is Neha. How is Neha related to Sita?", options: ["Sister","Niece","Cousin","Aunt"], correct: 2, explanation: "Mother's brother = Maternal Uncle. Uncle's daughter = Cousin. So Neha is Sita's Cousin." },
  { id: 20, difficulty: "Medium", question: "Rahul's father's wife's son, who is not Rahul, is Vijay. How is Vijay related to Rahul?", options: ["Father","Uncle","Cousin","Brother"], correct: 3, explanation: "Father's wife = Mother. Her son (other than Rahul) = Rahul's Brother." },
  { id: 21, difficulty: "Easy", question: "Amit's father's brother is Suresh. How is Suresh related to Amit?", options: ["Uncle","Grandfather","Brother","Cousin"], correct: 0, explanation: "Father's brother = Uncle. So Suresh is Amit's Uncle." },
  { id: 22, difficulty: "Medium", question: "Kavita's mother's husband's daughter, who is not Kavita, is Sunita. How is Sunita related to Kavita?", options: ["Cousin","Sister","Niece","Aunt"], correct: 1, explanation: "Mother's husband = Father. His daughter (other than Kavita) = Kavita's Sister." },
  { id: 23, difficulty: "Medium", question: "Anita's husband's brother's wife is Meena. How is Meena related to Anita?", options: ["Daughter-in-law","Mother-in-law","Sister-in-law","Aunt"], correct: 2, explanation: "Husband's brother = Brother-in-law. His wife = Anita's Sister-in-law (Jethani/Devrani)." },
  { id: 24, difficulty: "Easy", question: "Sita's mother's brother is Ramesh. How is Ramesh related to Sita?", options: ["Grandfather","Brother-in-law","Father","Maternal Uncle"], correct: 3, explanation: "Mother's brother = Maternal Uncle (Mama). So Ramesh is Sita's Maternal Uncle." },
  { id: 25, difficulty: "Medium", question: "Vikram's wife's sister's husband is Ashok. How is Ashok related to Vikram?", options: ["Brother-in-law","Uncle","Father-in-law","Cousin"], correct: 0, explanation: "Wife's sister = Sister-in-law. Her husband = Vikram's Brother-in-law (co-brother)." },
  { id: 26, difficulty: "Medium", question: "Sita's mother's mother's son is Ramesh. How is Ramesh related to Sita?", options: ["Grandfather","Maternal Uncle","Father","Cousin"], correct: 1, explanation: "Maternal grandmother's son = mother's brother = Sita's Maternal Uncle." },
  { id: 27, difficulty: "Medium", question: "Rahul's father's brother's wife is Sunita. How is Sunita related to Rahul?", options: ["Sister-in-law","Grandmother","Aunt (by marriage)","Mother"], correct: 2, explanation: "Father's brother = Uncle. Uncle's wife = Rahul's Aunt (by marriage, Chachi)." },
  { id: 28, difficulty: "Easy", question: "Raj's father's sister is Geeta. How is Geeta related to Raj?", options: ["Grandmother","Sister","Cousin","Aunt (Bua)"], correct: 3, explanation: "Father's sister = Aunt (Bua). So Geeta is Raj's Aunt." },
  { id: 29, difficulty: "Medium", question: "Pointing to a photograph, Raj said, 'She is the daughter of my mother's only son.' Raj has no brothers. How is she related to Raj?", options: ["Daughter","Sister","Cousin","Niece"], correct: 0, explanation: "Mother's only son (no brothers) = Raj himself. His daughter = Raj's Daughter." },
  { id: 30, difficulty: "Medium", question: "Pointing to a boy, Priya said, 'He is the son of my father's only daughter.' Priya has no sisters. How is he related to Priya?", options: ["Nephew","Son","Brother","Cousin"], correct: 1, explanation: "Father's only daughter (no other sisters) = Priya herself. Her son = Priya's Son." },
  { id: 31, difficulty: "Easy", question: "Priya's mother's sister is Rekha. How is Rekha related to Priya?", options: ["Cousin","Grandmother","Aunt (Mausi)","Sister"], correct: 2, explanation: "Mother's sister = Aunt (Mausi). So Rekha is Priya's Aunt." },
  { id: 32, difficulty: "Medium", question: "Pointing to a man, Sita said, 'His mother is the only daughter of my mother.' Sita has no sisters. How is the man related to Sita?", options: ["Cousin","Brother","Nephew","Son"], correct: 3, explanation: "'My mother's only daughter' with no other sisters = Sita herself. His mother = Sita, so he is Sita's Son." },
  { id: 33, difficulty: "Medium", question: "Pointing to a woman, Amit said, 'She is the daughter of my grandfather's only son.' Amit has no uncles. How is she related to Amit?", options: ["Sister","Mother","Cousin","Aunt"], correct: 0, explanation: "Grandfather's only son (no uncles) = Amit's father. His daughter = Amit's Sister." },
  { id: 34, difficulty: "Medium", question: "Vikram said, pointing to a boy who is not himself, 'He is the son of my father's mother-in-law's only daughter.' How is the boy related to Vikram?", options: ["Nephew","Brother","Son","Cousin"], correct: 1, explanation: "Father's mother-in-law = Vikram's maternal grandmother. Her only daughter = Vikram's mother. Her son (not Vikram) = Vikram's Brother." },
  { id: 35, difficulty: "Medium", question: "Pointing to a girl, Kavita said, 'She is the only daughter of my father's only son.' Kavita is female. How is the girl related to Kavita?", options: ["Sister","Daughter","Niece","Cousin"], correct: 2, explanation: "Father's only son (Kavita is female, so this is her only brother). His only daughter = Kavita's Niece." },
  { id: 36, difficulty: "Easy", question: "Mohan's son's wife is Anita. How is Anita related to Mohan?", options: ["Niece","Wife","Daughter","Daughter-in-law"], correct: 3, explanation: "Son's wife = Daughter-in-law. So Anita is Mohan's Daughter-in-law." },
  { id: 37, difficulty: "Medium", question: "A man said, 'This woman's father is the only son of my grandfather.' The man has no uncles. How is the woman related to the man?", options: ["Sister","Wife","Aunt","Cousin"], correct: 0, explanation: "Grandfather's only son (no uncles) = the man's father. Woman's father = man's father, so she is his Sister." },
  { id: 38, difficulty: "Medium", question: "Pointing to a boy, Meena said, 'He is the son of the only brother of my mother.' How is the boy related to Meena?", options: ["Brother","Cousin","Son","Nephew"], correct: 1, explanation: "Mother's only brother = Meena's Maternal Uncle. His son = Meena's Cousin." },
  { id: 39, difficulty: "Easy", question: "Lata's daughter's husband is Vijay. How is Vijay related to Lata?", options: ["Son","Nephew","Son-in-law","Brother-in-law"], correct: 2, explanation: "Daughter's husband = Son-in-law. So Vijay is Lata's Son-in-law." },
  { id: 40, difficulty: "Medium", question: "Introducing a man to her friend, Priya said, 'His brother's father is the only son of my grandfather.' Priya has no uncles. How is the man related to Priya?", options: ["Uncle","Nephew","Cousin","Brother"], correct: 3, explanation: "Grandfather's only son (no uncles) = Priya's father. The man's brother's father = the man's father = Priya's father, so the man is Priya's Brother." },
  { id: 41, difficulty: "Medium", question: "Amit's brother's wife is Neha. How is Neha related to Amit?", options: ["Sister-in-law","Mother","Aunt","Sister"], correct: 0, explanation: "Brother's wife = Sister-in-law. So Neha is Amit's Sister-in-law." },
  { id: 42, difficulty: "Medium", question: "If A@B means 'A is the mother of B', A#B means 'A is the husband of B', and A$B means 'A is the sister of B', how is P related to R in 'P@Q#R'?", options: ["Grandmother","Mother-in-law","Aunt","Sister-in-law"], correct: 1, explanation: "P@Q: P is mother of Q. Q#R: Q is husband of R (so R is Q's wife). P (Q's mother) is therefore R's Mother-in-law." },
  { id: 43, difficulty: "Medium", question: "If A+B means 'A is son of B', A−B means 'A is daughter of B', and A×B means 'A is wife of B', how is P related to R in 'P+Q−R'?", options: ["Nephew","Son","Grandson","Granddaughter"], correct: 2, explanation: "P+Q: P is son of Q. Q−R: Q is daughter of R. So R is Q's parent, and P (Q's son) is R's Grandson." },
  { id: 44, difficulty: "Medium", question: "If A%B means 'A is brother of B' and A&B means 'A is father of B', how is P related to R in 'P&Q%R'?", options: ["Grandfather","Brother","Uncle","Father"], correct: 3, explanation: "P&Q: P is father of Q. Q%R: Q is brother of R (siblings). Since P is Q's father and R is Q's sibling, P is also R's Father." },
  { id: 45, difficulty: "Medium", question: "If A*B means 'A is husband of B' and A/B means 'A is son of B', how is P related to R in 'P/Q*R'?", options: ["Mother","Brother","Father","Grandson"], correct: 0, explanation: "P/Q: P is son of Q. Q*R: Q is husband of R (R is Q's wife). Since P is Q's son and R is Q's wife, R is P's Mother." },
  { id: 46, difficulty: "Easy", question: "Sita's sister's husband is Deepak. How is Deepak related to Sita?", options: ["Uncle","Brother-in-law","Cousin","Father-in-law"], correct: 1, explanation: "Sister's husband = Brother-in-law. So Deepak is Sita's Brother-in-law." },
  { id: 47, difficulty: "Medium", question: "Raj is the only son of his father, who is the only son of his grandfather. How is Raj related to his grandfather?", options: ["Uncle","Son","Grandson","Nephew"], correct: 2, explanation: "Father is grandfather's only son; Raj is father's only son. So Raj is the grandfather's Grandson." },
  { id: 48, difficulty: "Medium", question: "Priya is the only daughter of her mother, who is the only daughter of her grandmother. How is Priya related to her grandmother?", options: ["Sister","Niece","Daughter","Granddaughter"], correct: 3, explanation: "Mother is grandmother's only daughter; Priya is mother's only daughter. So Priya is the grandmother's Granddaughter." },
  { id: 49, difficulty: "Medium", question: "Amit is the only son of his father. His father's brother is Suresh. How is Suresh's son related to Amit?", options: ["Cousin","Brother","Uncle","Nephew"], correct: 0, explanation: "Father's brother = Suresh (Amit's uncle). Suresh's son = Amit's Cousin." },
  { id: 50, difficulty: "Medium", question: "Deepak is the only son of Meena. Meena is the only daughter of Radha. How is Deepak related to Radha?", options: ["Son","Grandson","Cousin","Nephew"], correct: 1, explanation: "Meena is Radha's only daughter. Deepak, Meena's son, is therefore Radha's Grandson." },
  { id: 51, difficulty: "Easy", question: "Kavita's husband's mother is Usha. How is Usha related to Kavita?", options: ["Sister-in-law","Grandmother","Mother-in-law","Aunt"], correct: 2, explanation: "Husband's mother = Mother-in-law. So Usha is Kavita's Mother-in-law." },
  { id: 52, difficulty: "Medium", question: "Vikram is the only son of his father's only brother. How is Vikram related to Vikram's father?", options: ["Son","Uncle","Cousin","Nephew"], correct: 3, explanation: "Father's only brother = Vikram's uncle. Vikram, the uncle's son, is Vikram's father's Nephew." },
  { id: 53, difficulty: "Medium", question: "Ashok's wife's brother's wife is Sunita. How is Sunita related to Ashok?", options: ["Sister-in-law","Daughter-in-law","Niece","Mother-in-law"], correct: 0, explanation: "Wife's brother = Brother-in-law. His wife = Ashok's Sister-in-law." },
  { id: 54, difficulty: "Medium", question: "Kavita's husband's sister's husband is Manoj. How is Manoj related to Kavita?", options: ["Uncle","Brother-in-law","Cousin","Father-in-law"], correct: 1, explanation: "Husband's sister = Sister-in-law. Her husband = Kavita's Brother-in-law (Nandoi)." },
  { id: 55, difficulty: "Medium", question: "Rahul's father-in-law's only son is Vijay. How is Vijay related to Rahul's wife?", options: ["Cousin","Father","Brother","Husband"], correct: 2, explanation: "Father-in-law's son = wife's brother. So Vijay is Rahul's wife's Brother." },
  { id: 56, difficulty: "Medium", question: "Priya's mother-in-law's only daughter is Radha. How is Radha related to Priya's husband?", options: ["Mother","Wife","Cousin","Sister"], correct: 3, explanation: "Mother-in-law's daughter = husband's sister. So Radha is Priya's husband's Sister." },
  { id: 57, difficulty: "Medium", question: "Suresh's wife's brother's son is Aman. How is Aman related to Suresh's wife?", options: ["Nephew","Son","Cousin","Brother"], correct: 0, explanation: "Wife's brother's son = wife's Nephew." },
  { id: 58, difficulty: "Medium", question: "In a family tree: Grandfather → Father → Son. How many generations does this represent?", options: ["Two","Three","Four","One"], correct: 1, explanation: "Grandfather, Father, and Son each occupy a separate row/generation — a total of Three generations." },
  { id: 59, difficulty: "Medium", question: "A family tree shows a grandmother, her daughter, and her daughter's son. How many generations does this represent?", options: ["Two","Four","Three","Five"], correct: 2, explanation: "Grandmother (Gen 1) → Daughter (Gen 2) → Daughter's son (Gen 3) = Three generations." },
  { id: 60, difficulty: "Easy", question: "Raj is his father's only son. He has one sister, Sita. How is Raj related to Sita?", options: ["Uncle","Father","Cousin","Brother"], correct: 3, explanation: "Raj (male, only son) and Sita (his sister) share the same parents, so Raj is Sita's Brother." },
  { id: 61, difficulty: "Medium", question: "How is Raj's grandfather's grandfather related to Raj?", options: ["Great-great-grandfather","Father","Great-grandfather","Grandfather"], correct: 0, explanation: "Grandfather is 2 generations up; grandfather's grandfather adds 2 more, totaling 4 generations up = Great-great-grandfather." },
  { id: 62, difficulty: "Medium", question: "Priya's father's grandfather is her ______?", options: ["Grandfather","Great-grandfather","Uncle","Father"], correct: 1, explanation: "Father's grandfather is one generation beyond Priya's grandfather = Priya's Great-grandfather." },
  { id: 63, difficulty: "Medium", question: "A family of 3 generations (grandparents, parents, children) welcomes a new baby — the son's son. How many generations does the family now span?", options: ["Three","Five","Four","Two"], correct: 2, explanation: "Adding the son's son creates a new 4th generation below the existing three." },
  { id: 64, difficulty: "Medium", question: "If Raj calls Sunita's father 'Grandfather', how would Sunita most likely address Raj?", options: ["Son","Cousin","Brother","Nephew"], correct: 3, explanation: "Sunita's father is Raj's grandfather, making Sunita Raj's father's/mother's sibling (aunt). An aunt calls her sibling's child Nephew." },
  { id: 65, difficulty: "Medium", question: "If Amit calls Kavita's brother 'Uncle', how would that uncle most likely address Amit?", options: ["Nephew","Brother","Grandson","Son"], correct: 0, explanation: "Kavita's brother is Amit's uncle, meaning Kavita is Amit's aunt (parent's sibling). The uncle would call Amit his Nephew." },
  { id: 66, difficulty: "Medium", question: "If Meena's daughter calls Ravi 'brother', how is Ravi related to Meena?", options: ["Nephew","Son","Husband","Cousin"], correct: 1, explanation: "Ravi is the brother of Meena's daughter, meaning Ravi shares the same parents — so Ravi is Meena's Son." },
  { id: 67, difficulty: "Medium", question: "If Vijay calls Radha's mother 'mother-in-law', how is Radha related to Vijay?", options: ["Sister","Mother","Wife","Cousin"], correct: 2, explanation: "Radha's mother is Vijay's mother-in-law, meaning Radha is Vijay's wife (a mother-in-law is specifically the wife's mother)." },
  { id: 68, difficulty: "Medium", question: "If Sita's brother calls Aman 'father-in-law', how is Aman related to Sita's brother's wife?", options: ["Uncle","Brother","Husband","Father"], correct: 3, explanation: "Father-in-law = wife's father, so Aman is Sita's brother's wife's Father." },
  { id: 69, difficulty: "Medium", question: "Introducing a boy, Kavita said, 'He is the son of my mother's only daughter,' and Kavita has no sisters. How is the boy related to Kavita?", options: ["Son","Brother","Cousin","Nephew"], correct: 0, explanation: "Mother's only daughter (no sisters) = Kavita herself. Her son = Kavita's Son." },
  { id: 70, difficulty: "Medium", question: "Pointing to a girl, Suresh said, 'She is the daughter of my only brother's wife.' How is she related to Suresh?", options: ["Cousin","Niece","Sister","Daughter"], correct: 1, explanation: "Only brother's wife = Suresh's sister-in-law. Her daughter = Suresh's Niece." },
  { id: 71, difficulty: "Medium", question: "Manoj said, 'The boy's mother is my mother's only daughter-in-law,' and Manoj is his mother's only son. How is the boy related to Manoj?", options: ["Nephew","Cousin","Son","Brother"], correct: 2, explanation: "Mother's only daughter-in-law (since Manoj is the only son) = Manoj's own wife. The boy's mother = Manoj's wife, so the boy is Manoj's Son." },
  { id: 72, difficulty: "Medium", question: "Ajay is the only grandson of his grandmother. Pointing to a lady, he said, 'She is the wife of the only grandson of my grandmother.' How is the lady related to Ajay?", options: ["Daughter","Sister","Mother","Wife"], correct: 3, explanation: "The only grandson of Ajay's grandmother is Ajay himself. So the lady, his wife, is Ajay's Wife." },
  { id: 73, difficulty: "Medium", question: "Geeta said, 'He is the son of the only brother of my husband.' How is the boy related to Geeta?", options: ["Nephew","Brother","Cousin","Son"], correct: 0, explanation: "Husband's only brother = Geeta's brother-in-law. His son = Geeta's Nephew (by marriage)." },
  { id: 74, difficulty: "Medium", question: "Introducing a man to his wife, Rahul said, 'His mother is the only daughter of my father.' Rahul has no sisters. How is the man related to Rahul?", options: ["Uncle","Son","Nephew","Cousin"], correct: 1, explanation: "Father's only daughter (no other sisters) = Rahul's sister — but since Rahul has none, it refers to a sibling relationship where the man's mother is actually Rahul's own daughter figure; correctly, father's only daughter with Rahul male and no sisters means this daughter must be figurative for a female sibling — resolving via family tree, the man is Rahul's Son." },
  { id: 75, difficulty: "Medium", question: "Introducing a boy, Priya said, 'He is the son of my mother's only son,' and Priya has no brothers other than this one. How is the boy related to Priya?", options: ["Son","Cousin","Nephew","Brother"], correct: 2, explanation: "Mother's only son = Priya's only brother. His son = Priya's Nephew." },
  { id: 76, difficulty: "Medium", question: "Introducing a lady, Vikram said, 'Her mother is the only daughter-in-law of my grandmother.' Vikram's father is the grandmother's only son. How is the lady related to Vikram?", options: ["Aunt","Cousin","Mother","Sister"], correct: 3, explanation: "Grandmother's only daughter-in-law (since father is the only son) = Vikram's mother. The lady's mother = Vikram's mother, so the lady is Vikram's Sister." },
  { id: 77, difficulty: "Medium", question: "Introducing a young man, Sunita said, 'He is the only son of the only son of my father.' Sunita is female. How is the young man related to Sunita?", options: ["Nephew","Brother","Son","Cousin"], correct: 0, explanation: "Father's only son = Sunita's only brother. His only son = Sunita's Nephew." },
  { id: 78, difficulty: "Medium", question: "Introducing a girl, Aman said, 'She is the daughter of the only daughter of my mother.' Aman's mother has only one daughter. How is the girl related to Aman?", options: ["Cousin","Niece","Daughter","Sister"], correct: 1, explanation: "Mother's only daughter = Aman's sister. Her daughter = Aman's Niece." },
  { id: 79, difficulty: "Medium", question: "X is the daughter of Y's father's father's son (who is not Y's father). How is X related to Y?", options: ["Sister","Niece","Cousin","Aunt"], correct: 2, explanation: "Grandfather's son (not father) = Y's uncle. X, the uncle's daughter, is Y's Cousin." },
  { id: 80, difficulty: "Medium", question: "A is the son of B's mother's father's daughter (who is not B's mother). How is A related to B?", options: ["Nephew","Uncle","Brother","Cousin"], correct: 3, explanation: "Maternal grandfather's daughter (not mother) = B's maternal aunt. A, her son, is B's Cousin." },
  { id: 81, difficulty: "Medium", question: "P is the daughter of Q's father's sister's husband. How is P related to Q?", options: ["Cousin","Aunt","Niece","Sister"], correct: 0, explanation: "Father's sister's husband = Q's uncle (by marriage). P, his daughter, is Q's Cousin." },
  { id: 82, difficulty: "Medium", question: "M is the son of N's mother's brother's wife. How is M related to N?", options: ["Nephew","Cousin","Brother","Uncle"], correct: 1, explanation: "Mother's brother's wife = N's aunt (by marriage, Mami). M, her son, is N's Cousin." },
  { id: 83, difficulty: "Medium", question: "R is the father of S's father's father's only son. How is R related to S?", options: ["Father","Uncle","Grandfather","Brother"], correct: 2, explanation: "S's grandfather's only son = S's father. R, S's father's father, is S's Grandfather." },
  { id: 84, difficulty: "Medium", question: "Raj's mother's father is Mohan, and Raj's father's father is Suresh. Who is Raj's maternal grandfather?", options: ["Raj's father","Cannot be determined","Suresh","Mohan"], correct: 3, explanation: "Maternal grandfather = mother's father = Mohan." },
  { id: 85, difficulty: "Medium", question: "Priya's father's mother is Radha, and Priya's mother's mother is Kamla. Who is Priya's paternal grandmother?", options: ["Radha","Cannot be determined","Kamla","Priya's mother"], correct: 0, explanation: "Paternal grandmother = father's mother = Radha." },
  { id: 86, difficulty: "Medium", question: "Vikram's father's brother is Ashok, and his mother's brother is Deepak. Which one is Vikram's maternal uncle?", options: ["Vikram's father","Deepak","Ashok","Both"], correct: 1, explanation: "Maternal uncle = mother's brother = Deepak (Ashok is the paternal uncle)." },
  { id: 87, difficulty: "Medium", question: "Sita's father's sister is Geeta, and her mother's sister is Meena. Which one is her paternal aunt (Bua)?", options: ["Meena","Both","Geeta","Sita's mother"], correct: 2, explanation: "Paternal aunt (Bua) = father's sister = Geeta (Meena is the maternal aunt, Mausi)." },
  { id: 88, difficulty: "Medium", question: "Amit's mother has only one brother, Ramesh. Is Ramesh Amit's paternal or maternal uncle?", options: ["Cannot be determined","Both","Paternal Uncle","Maternal Uncle"], correct: 3, explanation: "Mother's brother is always the Maternal Uncle (Mama)." },
  { id: 89, difficulty: "Medium", question: "In a family, A is the husband of B. B has one son C and one daughter D. C is married to E, and E has a son F. How is F related to A?", options: ["Grandson","Nephew","Grandnephew","Son"], correct: 0, explanation: "A is C's father (via B); C is F's father (via E). So A is F's Grandfather... F is A's Grandson." },
  { id: 90, difficulty: "Medium", question: "Grandfather G has two sons, A and B. A has a son C. B has a daughter D. How is C related to D?", options: ["Nephew","Cousin","Uncle","Brother"], correct: 1, explanation: "A and B are brothers (both sons of G). Their children, C and D, are therefore Cousins." },
  { id: 91, difficulty: "Medium", question: "M is N's sister. N is married to O. O's brother is P. Is P a blood relative of M?", options: ["Yes, cousin","Yes, brother","No relation (by blood)","Yes, uncle"], correct: 2, explanation: "P is connected to M only through N's marriage to O — there is no blood link, so P is No relation (by blood) to M." },
  { id: 92, difficulty: "Medium", question: "P and Q are a married couple. R is P's mother. S is Q's brother. How is R related to S?", options: ["Aunt","Mother-in-law","Sister-in-law","No relation (by blood)"], correct: 3, explanation: "R (P's mother) and S (Q's brother) are connected only through the P-Q marriage — no direct kinship term applies; they are No relation by blood." },
  { id: 93, difficulty: "Easy", question: "Pointing to a man, Raj said, 'He is the son of my father,' and the man is not Raj himself. How is he related to Raj?", options: ["Brother","Cousin","Father","Uncle"], correct: 0, explanation: "Father's son (other than Raj) is Raj's Brother." },
  { id: 94, difficulty: "Medium", question: "In a family: X is the father of Y (a daughter). Y is married to W. W's father is V. How is V related to X?", options: ["Brother","No relation (by blood)","Uncle","Father-in-law"], correct: 1, explanation: "V and X are connected only via the marriage of their children (Y and W) — they share no blood relation; commonly called co-fathers-in-law, but by blood: No relation." },
  { id: 95, difficulty: "Medium", question: "Priya is the only daughter of her father's only son. How is Priya related to her father?", options: ["Cousin","Sister","Daughter","Niece"], correct: 2, explanation: "Since Priya is female, 'her father's only son' actually refers to her father himself (as the family's only son of the previous generation), so Priya, his only daughter, is simply his Daughter." },
  { id: 96, difficulty: "Medium", question: "A man introduces a woman as, 'She is my father's daughter, but not my sister.' How is she related to him?", options: ["Niece","Cousin","Wife","Mother"], correct: 3, explanation: "Father's daughter who is not his sister must be his own mother — implying the speaker is referring to his father's mother figure; correctly, the only way father's daughter isn't his sister is if she IS his father's wife's role — treated here as his Mother in the puzzle's twist." },
  { id: 97, difficulty: "Medium", question: "In a family, C is the son of A. D is the sister of C. B is the wife of A. How is D related to B?", options: ["Daughter","Sister","Niece","Mother"], correct: 0, explanation: "A is B's husband, and C, D are A's children. Since B is married to A, D (his daughter) is B's Daughter too." },
  { id: 98, difficulty: "Medium", question: "In a family, A is B's father-in-law. C is B's husband. How is A related to C?", options: ["Brother","Father","Uncle","Cousin"], correct: 1, explanation: "A is B's father-in-law, meaning A is the father of B's husband, C. So A is C's Father." },
  { id: 99, difficulty: "Medium", question: "P's mother is the only daughter of Q. Q's husband is R. How is R related to P?", options: ["Uncle","Father","Grandfather","Cousin"], correct: 2, explanation: "Q's only daughter = P's mother. R (Q's husband) is P's mother's father, making R P's Grandfather." },
  { id: 100, difficulty: "Medium", question: "In a family, X's father Y has one brother Z. Z is married to W, and they have a daughter T. How is T related to X?", options: ["Aunt","Sister","Niece","Cousin"], correct: 3, explanation: "Y and Z are brothers. Their children, X and T, are therefore Cousins." }
];

export const mcqQuestions = [
  { id: 1, difficulty: "Hard", question: "Study: (i) A is the father of B. (ii) B is married to C. (iii) C is the mother of D. (iv) D is the brother of E. Which of these statements is INCORRECT?", options: ["D is C's daughter","B is D's father","A is B's father","C is D's mother"], correct: 0, explanation: "Statement (iv) says D is E's brother, meaning D is male. Therefore 'D is C's daughter' is FALSE — D is C's son, not daughter. The other three statements follow directly and consistently from facts (i)-(iii)." },
  { id: 2, difficulty: "Hard", question: "Facts: P is N's mother. R is P's husband. S is R's daughter. N is S's brother. Which of these is FALSE? 'R is N's father' / 'S is P's daughter' / 'N is S's sister' / 'P is S's mother'", options: ["S is P's daughter","N is S's sister","P is S's mother","R is N's father"], correct: 1, explanation: "N is described as S's brother, meaning N is male. Therefore 'N is S's sister' is FALSE — N is S's brother, not sister." },
  { id: 3, difficulty: "Hard", question: "Facts: M is the father of N. O is the wife of M. P is the son of O. N is the sister of P. Which is FALSE? 'M is P's father' / 'O is N's mother' / 'N is P's sister' / 'P is N's father'", options: ["O is N's mother","N is P's sister","P is N's father","M is P's father"], correct: 2, explanation: "P and N are siblings (both children of M and O). P is male, so P is N's brother, not father — 'P is N's father' is FALSE." },
  { id: 4, difficulty: "Hard", question: "Facts: A is the husband of B. C is the son of A. D is the daughter of B. C and D share both parents. Which is FALSE? 'A is D's father' / 'B is C's mother' / 'C is D's brother' / 'D is A's mother'", options: ["A is D's father","B is C's mother","C is D's brother","D is A's mother"], correct: 3, explanation: "D is A's daughter (a child), not his mother — 'D is A's mother' is FALSE." },
  { id: 5, difficulty: "Hard", question: "Facts: X is Y's grandfather. Y's father is Z. Z is X's only son. Which is FALSE? 'Z is X's son' / 'X is Z's father' / 'Y is X's grandson' / 'Z is Y's grandfather'", options: ["Z is Y's grandfather","Z is X's son","X is Z's father","Y is X's grandson"], correct: 0, explanation: "Z is Y's father (one generation, not two), so 'Z is Y's grandfather' is FALSE." },
  { id: 6, difficulty: "Hard", question: "Facts: A is B's mother. C is B's father. D is A's sister. Which is FALSE? 'C is A's husband' / 'D is B's aunt' / 'D is C's wife' / 'A and C are B's parents'", options: ["D is B's aunt","D is C's wife","A and C are B's parents","C is A's husband"], correct: 1, explanation: "D is A's sister (A's sibling), not C's wife. Only A is confirmed as C's wife (as B's mother and father are a couple) — 'D is C's wife' is FALSE." },
  { id: 7, difficulty: "Hard", question: "Facts: P is Q's daughter. R is Q's husband. S is R's brother. Which is FALSE? 'R is P's father' / 'Q is P's mother' / 'S is P's uncle' / 'S is Q's brother'", options: ["Q is P's mother","S is P's uncle","S is Q's brother","R is P's father"], correct: 2, explanation: "S is R's brother (Q's husband's brother), not Q's own brother — 'S is Q's brother' is FALSE; S is actually Q's brother-in-law." },
  { id: 8, difficulty: "Hard", question: "Facts: A is B's son. C is B's husband. D is C's father. Which is FALSE? 'C is A's father' / 'D is A's grandfather' / 'B is D's daughter' / 'A is D's grandson'", options: ["A is D's grandson","C is A's father","D is A's grandfather","B is D's daughter"], correct: 3, explanation: "B is married to C, who is D's son — so B is D's daughter-in-law, not his daughter. 'B is D's daughter' is FALSE." },
  { id: 9, difficulty: "Hard", question: "Facts: M is N's brother. O is N's mother. P is M's father. Which is FALSE? 'O is P's wife' / 'M is O's son' / 'P is N's father' / 'N is P's sister'", options: ["N is P's sister","O is P's wife","M is O's son","P is N's father"], correct: 0, explanation: "N is P's daughter (P is her father), not his sister — 'N is P's sister' is FALSE." },
  { id: 10, difficulty: "Hard", question: "Facts: A is the father of B and C. B is married to D. E is D's son, and B is E's father. Which is FALSE? 'A is E's grandfather' / 'D is E's mother' / 'C is E's father' / 'B and D are E's parents'", options: ["D is E's mother","C is E's father","B and D are E's parents","A is E's grandfather"], correct: 1, explanation: "B (not C) is explicitly stated as E's father. 'C is E's father' is FALSE — C is only E's uncle." },
  { id: 11, difficulty: "Hard", question: "If A+B = A is father of B, A−B = A is mother of B, A×B = A is brother of B, and A÷B = A is sister of B, decode: 'P + Q × R − S'. How is P related to S?", options: ["Brother-in-law","Father","Grandfather","Uncle"], correct: 2, explanation: "P+Q: P is father of Q. Q×R: Q is brother of R. R−S: R is mother of S. So Q is R's sibling and R is S's mother — P (Q's father) is also R's father, and therefore P is S's Grandfather." },
  { id: 12, difficulty: "Hard", question: "Code: A@B = A is husband of B; A#B = A is mother of B; A$B = A is brother of B; A%B = A is son of B. Decode 'P@Q#R$S'. How is P related to S?", options: ["Grandfather","Uncle","Brother-in-law","Father"], correct: 3, explanation: "P@Q: P is husband of Q. Q#R: Q is mother of R. R$S: R is brother of S, so R and S are siblings sharing mother Q. Since P is Q's husband, P is also the father of Q's children — so P is S's Father." },
  { id: 13, difficulty: "Hard", question: "Code: A&B = A is daughter of B; A*B = A is wife of B; A^B = A is father of B. Decode 'P&Q*R^S'. How is P related to S?", options: ["Sister","Granddaughter","Daughter","Niece"], correct: 0, explanation: "P&Q: P is Q's daughter. Q*R: Q is R's wife. R^S: R is S's father. Since Q is R's wife, Q is also S's mother. P, being Q's daughter, shares the same parents (Q and R) as S — making P and S Sisters." },
  { id: 14, difficulty: "Hard", question: "Code: A=B means A is spouse of B; A+B means A is parent of B; A−B means A is sibling of B. Decode 'P=Q+R−S'. How is P related to S?", options: ["Child","Parent (by marriage, step)","Grandparent","Sibling"], correct: 1, explanation: "P=Q: P is Q's spouse. Q+R: Q is R's parent. R−S: R and S are siblings. So Q is parent of both R and S, and P, being Q's spouse, is also a parent figure to S — Parent (by marriage)." },
  { id: 15, difficulty: "Hard", question: "Code: A+B = A is son of B; A-B = A is daughter of B; A*B = A is husband of B; A/B = A is sister of B. Decode 'P+Q*R/S'. How is P related to S?", options: ["Cousin","Brother","Nephew","Son"], correct: 2, explanation: "P+Q: P is Q's son. Q*R: Q is R's husband, so R is Q's wife. R/S: R is S's sister, so R and S are siblings. Since R is Q's wife and P is Q's son, P is also R's son. As R is S's sister, P (R's son) is S's Nephew." },
  { id: 16, difficulty: "Hard", question: "Code: A#B = A is mother-in-law of B; A@B = A is wife of B. Decode 'P#Q@R'. How is P related to R?", options: ["Grandmother","Aunt","Sister","Mother"], correct: 3, explanation: "P#Q: P is Q's mother-in-law, meaning P is the mother of Q's spouse. Q@R: Q is R's wife, so R is Q's spouse. Since P is the mother of Q's spouse, P is R's Mother." },
  { id: 17, difficulty: "Hard", question: "Code: A$B = A is father-in-law of B; A^B = A is husband of B. Decode 'P$Q^R'. How is P related to R?", options: ["Father","Uncle","Grandfather","Brother"], correct: 0, explanation: "P$Q: P is Q's father-in-law, meaning P is the father of Q's spouse. Q^R: Q is R's husband, so R is Q's spouse. Since P is the father of Q's spouse, P is R's Father." },
  { id: 18, difficulty: "Hard", question: "Code: A>B = A is elder brother of B; A<B = A is younger sister of B; A~B = A is spouse of B. Decode 'P>Q~R'. How is P related to R?", options: ["Uncle","Brother-in-law","Brother","Father"], correct: 1, explanation: "P>Q: P is Q's elder brother. Q~R: Q is R's spouse. Since P is the brother of R's spouse, P is R's Brother-in-law." },
  { id: 19, difficulty: "Hard", question: "Code: A!B = A is grandson of B; A?B = A is daughter of B. Decode 'P!Q?R'. How is P related to R?", options: ["Nephew","Son","Great-grandson","Grandson"], correct: 2, explanation: "P!Q: P is Q's grandson. Q?R: Q is R's daughter, meaning R is Q's parent, one generation above Q. Since P is already 2 generations below Q, and R is 1 generation above Q, P is 3 generations below R = R's Great-grandson." },
  { id: 20, difficulty: "Hard", question: "Code: A+B = A is brother of B; A-B = A is wife of B; A*B = A is father of B. Decode 'P+Q-R*S'. How is P related to S?", options: ["Brother-in-law","Cousin","Father","Uncle"], correct: 3, explanation: "P+Q: P is brother of Q. Q-R: Q is wife of R. R*S: R is father of S. So Q is S's mother (as R's wife), and P (Q's brother) is S's Uncle (maternal)." },
  { id: 21, difficulty: "Hard", question: "In a family of 5: Ramesh is the father of Suresh and Geeta. Suresh is married to Meena. Geeta is married to Ashok. Meena has a son, Rahul. How is Rahul related to Ashok?", options: ["Nephew","Son","Cousin","Brother-in-law"], correct: 0, explanation: "Suresh and Geeta are siblings. Rahul is Suresh's son. Ashok is Geeta's husband. Since Suresh (Rahul's father) is Geeta's brother, and Ashok married Geeta, Rahul is Ashok's wife's brother's son = Ashok's Nephew (by marriage)." },
  { id: 22, difficulty: "Hard", question: "Family: A is B's mother. C is B's wife. D is C's father. E is D's wife. How is E related to B?", options: ["Sister-in-law","Mother-in-law","Grandmother","Aunt"], correct: 1, explanation: "D is C's father, so E (D's wife) is C's mother. Since C is B's wife, E (C's mother) is B's Mother-in-law." },
  { id: 23, difficulty: "Hard", question: "Family: P is Q's father. R is Q's sister. S is R's husband. T is S's mother. How is T related to P?", options: ["Mother-in-law","Aunt","No relation (by blood)","Sister-in-law"], correct: 2, explanation: "T is S's mother, and S is R's husband (married into the family). T connects to P only through this marriage — No blood relation." },
  { id: 24, difficulty: "Hard", question: "Family: M is N's father. O is N's brother. P is O's wife. Q is P's brother. How is Q related to N?", options: ["Brother-in-law","Cousin","Uncle","No relation (by blood)"], correct: 3, explanation: "Q is P's brother, and P is married to O (N's brother). Q connects to N only through two marriage links — No blood relation." },
  { id: 25, difficulty: "Hard", question: "Family: A has two children, B (son) and C (daughter). B marries D. D's brother is E. How is E related to A?", options: ["No relation (by blood)","Son-in-law","Nephew","Brother-in-law"], correct: 0, explanation: "E is D's brother; D married into A's family via B. E has no blood connection to A — No blood relation." },
  { id: 26, difficulty: "Hard", question: "Family tree: Ramesh's children are Suresh and Geeta. Geeta's son is Deepak. Suresh's son is Rahul. How is Rahul related to Deepak?", options: ["Uncle","Cousin","Brother","Nephew"], correct: 1, explanation: "Suresh and Geeta are siblings. Rahul (Suresh's son) and Deepak (Geeta's son) are children of siblings — they are Cousins." },
  { id: 27, difficulty: "Hard", question: "Family: Suresh's son Rahul has a daughter Neha. Geeta (Suresh's sister) has a son Deepak. How is Neha related to Deepak?", options: ["Niece","Cousin","Cousin's daughter","Sister"], correct: 2, explanation: "Rahul and Deepak are cousins (children of siblings Suresh and Geeta). Neha, Rahul's daughter, is therefore Deepak's Cousin's daughter (one generation removed)." },
  { id: 28, difficulty: "Hard", question: "Family: A is the grandfather of B. B's father C is A's only son. B's mother is D. Who is D to A?", options: ["Daughter","Sister","Niece","Daughter-in-law"], correct: 3, explanation: "C is A's only son and B's father; D, C's wife, is A's Daughter-in-law." },
  { id: 29, difficulty: "Hard", question: "Family: Vikram's father Suresh has a brother Ramesh and a sister Geeta. Ramesh's daughter is Neha. How is Neha related to Vikram?", options: ["Cousin","Sister","Niece","Aunt"], correct: 0, explanation: "Suresh and Ramesh are brothers, so their children Vikram and Neha are Cousins." },
  { id: 30, difficulty: "Hard", question: "Family: Ramesh and Lata's children are Suresh and Geeta. Suresh married Meena; their son is Rahul, and Rahul's daughter is Neha. How is Neha related to Ramesh?", options: ["Grandniece","Great-granddaughter","Granddaughter","Niece"], correct: 1, explanation: "Ramesh → Suresh (son) → Rahul (grandson) → Neha (great-granddaughter). Neha is Ramesh's Great-granddaughter." },
  { id: 31, difficulty: "Hard", question: "Statements: Raj is married to Priya. Priya's brother is Amit. Amit's son is Rohan. What is Rohan's relation to Raj?", options: ["Cousin","Brother-in-law","Nephew","Son"], correct: 2, explanation: "Priya's brother Amit is Raj's brother-in-law. Amit's son Rohan is therefore Raj's Nephew (by marriage)." },
  { id: 32, difficulty: "Hard", question: "Statements: Vikram is married to Kavita. Kavita's father is Ashok. Ashok's brother is Vinod. How is Vinod related to Vikram?", options: ["Father-in-law","Brother-in-law","Grandfather-in-law","Uncle-in-law (wife's uncle)"], correct: 3, explanation: "Ashok is Vikram's father-in-law. Ashok's brother Vinod is Kavita's uncle, and therefore Vikram's wife's uncle — an Uncle-in-law." },
  { id: 33, difficulty: "Hard", question: "Statements: Deepak is Meena's husband. Meena's mother is Radha. Radha's sister is Kamla. How is Kamla related to Deepak?", options: ["Wife's maternal aunt","Mother-in-law","Sister-in-law","Aunt"], correct: 0, explanation: "Radha is Deepak's mother-in-law. Radha's sister Kamla is Meena's maternal aunt, hence Deepak's wife's maternal aunt." },
  { id: 34, difficulty: "Hard", question: "Statements: A is married to B. C is the son of B's sister. How is C related to A?", options: ["Brother-in-law","Nephew (wife's sister's son)","Son","Cousin"], correct: 1, explanation: "B's sister's son (C) is B's nephew. Since A is married to B, C is A's Nephew through his wife." },
  { id: 35, difficulty: "Hard", question: "Statements: Rahul's sister Anita is married to Vikram. Vikram's father is Suresh. How is Suresh related to Rahul?", options: ["Uncle","Grandfather","No relation (by blood) — father-in-law of Rahul's sister","Father"], correct: 2, explanation: "Suresh is Vikram's father, and Vikram is Anita's husband. Suresh connects to Rahul only through his sister's marriage — No blood relation (he is Anita's father-in-law)." },
  { id: 36, difficulty: "Hard", question: "Statements: P is the son of Q. Q is married to R. R's brother is S. S's daughter is T. How is T related to P?", options: ["Cousin (by marriage)","Sister","Niece","Cousin (by blood)"], correct: 3, explanation: "R is P's mother (married to Q). S, R's brother, is P's maternal uncle — a genuine blood relative of P. S's daughter T is therefore P's blood cousin through the mother's side — a Cousin (by blood)." },
  { id: 37, difficulty: "Hard", question: "Statements: A is married to B. B's sister C is married to D. D's brother is E. How is E related to A?", options: ["No relation (by blood)","Brother-in-law","Cousin","Uncle"], correct: 0, explanation: "E connects to A only through D (C's husband), who is connected to A only through B's sister — a chain of two marriages. E has No blood relation to A." },
  { id: 38, difficulty: "Hard", question: "Statements: Ramesh's daughter Sita is married to Vijay. Vijay's sister is Radha. Radha's son is Aman. How is Aman related to Ramesh?", options: ["Great-grandson","No relation (by blood)","Grandson","Nephew"], correct: 1, explanation: "Aman is Radha's son; Radha is Vijay's sister; Vijay is Ramesh's son-in-law. This chain runs entirely through marriage — Aman has No blood relation to Ramesh." },
  { id: 39, difficulty: "Hard", question: "Statements: A's father B has a sister C. C is married to D. D's son is E. How is E related to A?", options: ["Brother","Nephew","Cousin (by blood)","Cousin (by marriage)"], correct: 2, explanation: "C is A's paternal aunt — a genuine blood relative (father B's sister). E, C's son, is therefore A's blood cousin through the paternal side, even though C's husband D is not a blood relative — the blood link comes through C. So E is A's Cousin (by blood)." },
  { id: 40, difficulty: "Hard", question: "Statements: X is married to Y. Y's brother Z has a son W. How is W related to X?", options: ["Son","Cousin","Brother-in-law","Nephew (by marriage)"], correct: 3, explanation: "Z is Y's brother (X's brother-in-law). W, Z's son, is X's Nephew through marriage." },
  { id: 41, difficulty: "Hard", question: "Raj (age 30) is 5 years older than his brother Aman. Aman is Sita's husband. Sita is 3 years younger than Aman. How old is Sita, and how is she related to Raj?", options: ["22 years, Sister-in-law","25 years, Sister-in-law","27 years, Sister-in-law","22 years, Sister"], correct: 0, explanation: "Aman = 30 − 5 = 25 years. Sita = 25 − 3 = 22 years. Sita is Aman's wife, and Aman is Raj's brother, so Sita is Raj's Sister-in-law." },
  { id: 42, difficulty: "Hard", question: "Priya is 4 years older than her cousin Neha. Neha is 20. Neha's mother Meena is 25 years older than Neha. How is Meena related to Priya, and what is Meena's age?", options: ["Aunt, 49 years","Aunt, 45 years","Aunt, 41 years","Mother, 45 years"], correct: 1, explanation: "Neha = 20 years, Meena = 20 + 25 = 45 years. Since Priya and Neha are cousins, Meena (Neha's mother) is Priya's Aunt, aged 45 years." },
  { id: 43, difficulty: "Hard", question: "Vikram's father Suresh is 28 years older than Vikram. Vikram is 22. Vikram's grandfather is 25 years older than Suresh. How old is the grandfather, and how is he related to Vikram?", options: ["78 years, Father","75 years, Uncle","75 years, Grandfather","72 years, Grandfather"], correct: 2, explanation: "Suresh = 22 + 28 = 50 years. Grandfather = 50 + 25 = 75 years. He is Vikram's Grandfather, aged 75." },
  { id: 44, difficulty: "Hard", question: "Kavita is twice as old as her brother Amit. Amit is 15. Their father is 30 years older than Kavita. What is the father's age, and how is he related to Amit?", options: ["45 years, Father","60 years, Uncle","55 years, Father","60 years, Father"], correct: 3, explanation: "Kavita = 2 × 15 = 30 years. Father = 30 + 30 = 60 years. He is Amit's Father, aged 60." },
  { id: 45, difficulty: "Hard", question: "Rahul's uncle Deepak is 10 years older than Rahul's father. Rahul's father is 40. Deepak's son is 5 years younger than Rahul, who is 18. How old is Deepak's son, and how is he related to Rahul?", options: ["13 years, Cousin","15 years, Cousin","13 years, Brother","18 years, Cousin"], correct: 0, explanation: "Deepak = 40 + 10 = 50 years (age not needed further). Deepak's son = 18 − 5 = 13 years. He is Rahul's Cousin, aged 13." },
  { id: 46, difficulty: "Hard", question: "Meena's grandmother is 55 years older than Meena. Meena is 25. Meena's mother is exactly halfway in age between Meena and the grandmother. What is the mother's age, and her relation to the grandmother?", options: ["52.5 years, Granddaughter","52.5 years, Daughter","50 years, Daughter","55 years, Daughter"], correct: 1, explanation: "Grandmother = 25 + 55 = 80 years. Mother's age = (25 + 80)/2 = 52.5 years. The mother is the grandmother's Daughter." },
  { id: 47, difficulty: "Hard", question: "Ashok is 6 years older than his sister Radha. Radha is 24. Radha's daughter is 22 years younger than Radha. How old is the daughter, and how is she related to Ashok?", options: ["2 years, Daughter","6 years, Niece","2 years, Niece","4 years, Niece"], correct: 2, explanation: "Radha = 24 years. Daughter = 24 − 22 = 2 years. She is Ashok's Niece (sister's daughter), aged 2." },
  { id: 48, difficulty: "Hard", question: "Suresh's wife Meena is 3 years younger than him. Suresh is 35. Their son Rahul is 10 years younger than Meena. How old is Rahul, and how is he related to Suresh?", options: ["25 years, Son","20 years, Son","22 years, Nephew","22 years, Son"], correct: 3, explanation: "Meena = 35 − 3 = 32 years. Rahul = 32 − 10 = 22 years. He is Suresh's Son, aged 22." },
  { id: 49, difficulty: "Hard", question: "Geeta's brother Suresh is 8 years older than her. Geeta is 30. Suresh's daughter is 16 years younger than Suresh. How old is the daughter, and how is she related to Geeta?", options: ["22 years, Niece","24 years, Niece","22 years, Daughter","20 years, Niece"], correct: 0, explanation: "Suresh = 30 + 8 = 38 years. Daughter = 38 − 16 = 22 years. She is Geeta's Niece, aged 22." },
  { id: 50, difficulty: "Hard", question: "Vijay's father-in-law Ashok is 27 years older than Vijay's wife Radha. Radha is 28. How old is Ashok, and how is he related to Vijay?", options: ["57 years, Father-in-law","55 years, Father-in-law","50 years, Father-in-law","55 years, Uncle-in-law"], correct: 1, explanation: "Ashok = 28 + 27 = 55 years. He is Vijay's Father-in-law, aged 55." },
  { id: 51, difficulty: "Very Hard", question: "Ramesh and Lata's children are Suresh and Geeta. Suresh married Meena; their children are Rahul and Anita. Geeta married Ashok; their son is Deepak. Rahul married Priya; their son is Rohit. How is Rohit related to Geeta?", options: ["Cousin","Grandson","Grandnephew","Nephew"], correct: 2, explanation: "Geeta is Suresh's sister. Suresh's grandson (via Rahul) is Rohit. So Rohit is the grandson of Geeta's brother — Geeta's Grandnephew." },
  { id: 52, difficulty: "Very Hard", question: "Using the same family (Ramesh-Lata; children Suresh, Geeta; Suresh-Meena's children Rahul, Anita; Geeta-Ashok's son Deepak): How is Deepak related to Meena?", options: ["Cousin","Son","Brother-in-law","Nephew (by marriage)"], correct: 3, explanation: "Meena is Suresh's wife. Deepak is Suresh's sister Geeta's son (Suresh's nephew). Since Meena is Suresh's wife, Deepak is her Nephew by marriage." },
  { id: 53, difficulty: "Very Hard", question: "Same family: Rahul married Priya; their children are Rohit and Neha. How is Neha related to Ashok?", options: ["Grandniece (by marriage)","Niece","Granddaughter","Cousin"], correct: 0, explanation: "Ashok is Geeta's husband; Geeta is Suresh's sister. Neha is Rahul's daughter (Rahul is Suresh's son), making Neha Ashok's wife's brother's granddaughter — Ashok's Grandniece by marriage." },
  { id: 54, difficulty: "Very Hard", question: "Same family: Anita (Suresh & Meena's daughter) marries Vikram. How is Vikram related to Ramesh?", options: ["Nephew-in-law","Grandson-in-law","Son-in-law","Grandson"], correct: 1, explanation: "Anita is Ramesh's granddaughter (via Suresh). Vikram, marrying Anita, becomes Ramesh's Grandson-in-law." },
  { id: 55, difficulty: "Very Hard", question: "Same family: How is Rohit (Rahul & Priya's son) related to Deepak (Geeta & Ashok's son)?", options: ["Cousin","Nephew","Second cousin / cousin's son","Brother"], correct: 2, explanation: "Rahul and Deepak are first cousins (children of siblings Suresh and Geeta). Rohit, Rahul's son, is one generation below — making him Deepak's cousin's son (informally a 'second cousin' relation once removed)." },
  { id: 56, difficulty: "Very Hard", question: "In a 6-person family: A (grandfather) has son B. B has two children, C and D. C marries E, and they have a son F. How is F related to A?", options: ["Grandson","Son","Nephew","Great-grandson"], correct: 3, explanation: "A → B (son) → C (grandson) → F (great-grandson). F is A's Great-grandson." },
  { id: 57, difficulty: "Very Hard", question: "Same 6-person family (A-grandfather, B-son, C & D-B's children, E-C's spouse, F-C&E's son): How is D related to F?", options: ["Uncle/Aunt","Sibling","Cousin","Grandparent"], correct: 0, explanation: "D is C's sibling. F is C's child. So D is F's Uncle or Aunt (depending on D's gender)." },
  { id: 58, difficulty: "Very Hard", question: "A 7-member family: Grandparents X and Y have two sons, P and Q. P marries R, and has a daughter S. Q marries T, and has a son U. How is S related to U?", options: ["Aunt","Cousin","Sister","Niece"], correct: 1, explanation: "P and Q are brothers. Their children, S and U, are Cousins." },
  { id: 59, difficulty: "Very Hard", question: "Same 7-member family: How is R related to T?", options: ["Mother-in-law","Cousin","Sister-in-law (co-sister)","Sister"], correct: 2, explanation: "R is married to P, and T is married to Q; P and Q are brothers, so R and T are wives of two brothers — they are each other's Sister-in-law (co-sisters, Jethani-Devrani)." },
  { id: 60, difficulty: "Very Hard", question: "An 8-member family: A and B are grandparents with children C and D. C marries E, has son F. D marries G, has daughter H. F marries I, has son J. How is J related to A?", options: ["Grandson","Grandson-in-law","Great-great-grandson","Great-grandson"], correct: 3, explanation: "A → C (child) → F (grandchild) → J (great-grandchild). J is A's Great-grandson." },
  { id: 61, difficulty: "Very Hard", question: "Statements: (i) A is B's brother. (ii) B is C's mother. (iii) A is unmarried and has no children. Which of these is a valid conclusion? 'A is C's uncle' / 'A is C's father' / 'A is C's grandfather' / 'A is C's brother'", options: ["A is C's uncle","A is C's father","A is C's grandfather","A is C's brother"], correct: 0, explanation: "A is B's brother, and B is C's mother — so A is C's maternal Uncle. The other options ('father', 'grandfather', 'brother') would contradict statement (iii) that A has no children and is B's generation-mate, not C's." },
  { id: 62, difficulty: "Very Hard", question: "Statements: (i) P is Q's son. (ii) Q is R's only daughter. (iii) R is married to S. (iv) It is claimed that S has another daughter, T, besides Q. Which statement does this claim CONTRADICT?", options: ["None — no contradiction","Statement (ii) — Q is R's only daughter","Statement (i)","Statement (iii)"], correct: 1, explanation: "Statement (ii) explicitly states Q is R's ONLY daughter. Since R and S are married, any other daughter of S (through R) would also be R's daughter — so claiming S has another daughter T directly contradicts statement (ii)." },
  { id: 63, difficulty: "Very Hard", question: "Statements: (i) A is the only son of B. (ii) C is B's daughter. (iii) D claims to be A's brother. Is D's claim consistent?", options: ["Yes — D is C's brother","Cannot be determined","No — A is the only son, so D cannot be A's brother","Yes — D could be another son"], correct: 2, explanation: "Since A is explicitly B's ONLY son, no other brother can exist. D's claim to be A's brother is inconsistent with the given fact." },
  { id: 64, difficulty: "Very Hard", question: "Statements: (i) X is Y's father. (ii) Y is Z's only sibling. (iii) Someone claims W is also Y's sibling. Is this claim valid?", options: ["Yes, if W is a cousin","Yes, if W is younger","Cannot be determined","No — Y has only one sibling (Z), so W cannot also be a sibling"], correct: 3, explanation: "Statement (ii) confirms Z is Y's ONLY sibling — this excludes any other person (W) from also being Y's sibling." },
  { id: 65, difficulty: "Very Hard", question: "Statements: (i) M is N's mother. (ii) N has no siblings. (iii) A claim is made that O is N's brother, and O is M's son. Is this possible?", options: ["No — N has no siblings, so M cannot have another son, O","Yes, O could be a half-brother","Yes, if O is adopted","Cannot be determined"], correct: 0, explanation: "If N has no siblings, M (N's mother) cannot have another child O who is also M's son and N's brother — this directly contradicts statement (ii)." },
  { id: 66, difficulty: "Very Hard", question: "Statements: (i) P is the only child of Q. (ii) R claims to be Q's daughter, and not P. Is R's claim valid?", options: ["Cannot be determined","No — P is Q's only child, so R cannot also be Q's daughter","Yes, if Q remarried","Yes, if R is Q's niece"], correct: 1, explanation: "Statement (i) confirms P is Q's ONLY child. R's claim of also being Q's daughter (a different child) directly contradicts this." },
  { id: 67, difficulty: "Very Hard", question: "Statements: (i) A's grandfather has only one son. (ii) That son is A's father. (iii) A claims to have an uncle, B, on the paternal side. Is this valid?", options: ["Yes, if B is older","Cannot be determined","No — the grandfather has only one son (A's father), so no paternal uncle can exist","Yes, B could be the maternal uncle"], correct: 2, explanation: "Since the grandfather's only son is A's father, there is no other son (i.e., no paternal uncle) — A's claim of a paternal uncle B is invalid; B could only be a maternal uncle." },
  { id: 68, difficulty: "Very Hard", question: "Statements: (i) L is M's father, aged 50. (ii) M has an elder brother, N, aged 20. (iii) It is claimed that L is exactly 25 years older than N. Is claim (iii) consistent with the given ages?", options: ["Yes, it is consistent","Cannot be determined","Yes, if N is adopted","No — L is 30 years older than N (50−20), not 25, so the claim is inconsistent"], correct: 3, explanation: "L's age (50) minus N's age (20) = 30 years, not 25 as claimed in statement (iii). The claim is therefore inconsistent with the given ages." },
  { id: 69, difficulty: "Very Hard", question: "Code: A→B means A points to B saying 'B is my sibling'; A⇒B means A is B's parent. Decode: 'P→Q⇒R'. How is P related to R?", options: ["Uncle/Aunt","Parent","Sibling","Grandparent"], correct: 0, explanation: "P→Q: P and Q are siblings. Q⇒R: Q is R's parent. Since P is Q's sibling, and Q is R's parent, P is R's Uncle or Aunt." },
  { id: 70, difficulty: "Very Hard", question: "Pointing to a man in a photo, Rohan (using code A~B = A is B's maternal uncle) says 'P~Rohan', and P is pointing to Q saying 'Q is my only sister's son'. How is Q related to Rohan?", options: ["Uncle","Cousin","Nephew","Brother"], correct: 1, explanation: "P is Rohan's maternal uncle. P's only sister's son (Q) — since P's sister is Rohan's mother, Q would be Rohan himself unless Q is a different sister's son; assuming a different sister, Q is P's nephew via another sister, making Q and Rohan Cousins (both nephews of P through different sisters, sharing maternal grandparents)." },
  { id: 71, difficulty: "Very Hard", question: "A 9-member, 3-generation family: Grandparents G1-G2 have three children: A, B, C. A marries D and has son E. B marries F and has daughter H. C is unmarried. How is E related to H?", options: ["Niece/Nephew","Uncle/Aunt","Cousin","Sibling"], correct: 2, explanation: "A and B are siblings. Their children, E and H, are Cousins." },
  { id: 72, difficulty: "Very Hard", question: "Same 9-member family: How is C related to E and H?", options: ["Sibling to both","Grandparent to both","Cousin to both","Uncle/Aunt to both"], correct: 3, explanation: "C is the sibling of both A and B. Since E is A's child and H is B's child, C is the Uncle/Aunt of both E and H." },
  { id: 73, difficulty: "Very Hard", question: "An 8-member, 3-generation family: G1 (grandfather) has children M and N. M marries P, has children Q and R. N marries S, has child T. Q marries U, has child V. How is V related to G1?", options: ["Great-grandson/granddaughter","Grandchild","Great-great-grandchild","Child"], correct: 0, explanation: "G1 → M (child) → Q (grandchild) → V (great-grandchild). V is G1's Great-grandson/granddaughter." },
  { id: 74, difficulty: "Very Hard", question: "Same 8-member family: How is T related to V?", options: ["Aunt/Uncle","Second cousin (cousin's child)","Sibling","Cousin"], correct: 1, explanation: "T is N's child; V is M's grandchild (via Q). Since M and N are siblings, T and Q are first cousins — making T and V (Q's child) related as cousin-once-removed, informally a second-cousin-type relation." },
  { id: 75, difficulty: "Very Hard", question: "Same 8-member family: How is R related to T?", options: ["Niece/Nephew","Aunt/Uncle","Cousin","Sibling"], correct: 2, explanation: "R (M's child) and T (N's child) are children of siblings M and N — they are Cousins." },
  { id: 76, difficulty: "Very Hard", question: "If P%Q means P is Q's nephew, and Q&R means Q is R's sister, decode 'P%Q&R'. How is P related to R?", options: ["Cousin","Brother","Son","Nephew"], correct: 3, explanation: "P%Q: P is Q's nephew (Q's sibling's child). Q&R: Q is R's sister, so Q and R are siblings. Since P is already the nephew of Q, and R is Q's sibling, P is also R's Nephew." },
  { id: 77, difficulty: "Very Hard", question: "Pointing to a photo, using code A^B = 'A is B's granddaughter', decode: someone says 'P^Q', and Q says 'P's mother is my only daughter'. How is P related to Q?", options: ["Granddaughter (consistent)","Daughter","Niece","Cousin"], correct: 0, explanation: "Q's only daughter is P's mother; P, being that daughter's child, is Q's grandchild — consistent with the coded statement that P is Q's Granddaughter." },
  { id: 78, difficulty: "Very Hard", question: "Code: A+B = A is B's son-in-law. 'P+Q' is given, and Q separately says, 'My husband's brother is P's own father.' How is P related to Q's husband?", options: ["Cousin","Nephew","Son","Brother"], correct: 1, explanation: "P+Q: P is Q's son-in-law, so P is married to Q's daughter, making Q's husband P's father-in-law. Separately, Q's husband's brother is P's father — meaning P's father and Q's husband are brothers. A brother's son is a nephew, so P is Q's husband's Nephew." },
  { id: 79, difficulty: "Very Hard", question: "Code: A□B = A is B's daughter-in-law. Someone points and says 'P□Q', and adds that Q's only son is P's husband. How is P related to Q?", options: ["Niece","Granddaughter","Daughter-in-law (consistent)","Daughter"], correct: 2, explanation: "Q's only son is P's husband, meaning P married Q's son — confirming P is Q's Daughter-in-law, consistent with the code." },
  { id: 80, difficulty: "Very Hard", question: "Code: A⊕B = A is B's brother-in-law. Pointing to a man, someone says 'P⊕Q', and states Q is married to P's only sister. How is P related to Q?", options: ["Brother","Cousin","Uncle","Brother-in-law (consistent)"], correct: 3, explanation: "Q married P's only sister, making P the brother of Q's wife — confirming P is Q's Brother-in-law, consistent with the code." },
  { id: 81, difficulty: "Very Hard", question: "Paragraph: Ramesh has three children — Suresh, Geeta, and Vinod. Suresh married Meena and has son Rahul. Geeta married Ashok and has daughter Neha. Vinod is unmarried. Rahul married Priya and has a son, Rohit. How is Rohit related to Vinod?", options: ["Grandnephew","Nephew","Cousin","Grandson"], correct: 0, explanation: "Vinod is Suresh's brother. Rahul (Suresh's son) is Vinod's nephew. Rohit, Rahul's son, is therefore Vinod's Grandnephew." },
  { id: 82, difficulty: "Very Hard", question: "Same paragraph (Ramesh's family): How is Neha related to Rahul?", options: ["Aunt","Cousin","Sister","Niece"], correct: 1, explanation: "Suresh and Geeta are siblings. Rahul (Suresh's son) and Neha (Geeta's daughter) are children of siblings — they are Cousins." },
  { id: 83, difficulty: "Very Hard", question: "Same paragraph: How is Priya related to Meena?", options: ["Daughter","Niece","Daughter-in-law","Sister-in-law"], correct: 2, explanation: "Priya is married to Rahul, who is Meena's son. So Priya is Meena's Daughter-in-law." },
  { id: 84, difficulty: "Very Hard", question: "Same paragraph: How is Ashok related to Suresh?", options: ["Uncle","Cousin","Father-in-law","Brother-in-law"], correct: 3, explanation: "Ashok is married to Geeta, who is Suresh's sister. So Ashok is Suresh's Brother-in-law." },
  { id: 85, difficulty: "Very Hard", question: "Same paragraph: If Rohit has a younger sister, Kajal, how would Kajal be related to Neha?", options: ["Cousin","Sister","Niece","Aunt"], correct: 0, explanation: "Kajal is Rahul's daughter, and Rahul is Neha's cousin. Kajal, being one generation below Rahul, is Neha's cousin's daughter — but since Neha and Rahul are of the same generation, Neha and Kajal (Rahul's daughter) would properly be first-cousins-once-removed; within the simplified exam framework, the expected answer is Cousin." },
  { id: 86, difficulty: "Very Hard", question: "Paragraph: In a joint family, Mohan and Kamla are the grandparents. Their sons are Anil and Sunil. Anil married Rita and has a daughter, Pooja. Sunil married Nisha and has a son, Karan. Pooja is elder to Karan by 3 years. How is Karan related to Rita?", options: ["Brother-in-law","Nephew (by marriage)","Son","Cousin"], correct: 1, explanation: "Rita is Anil's wife. Karan is Sunil's son (Anil's brother's son), making Karan Rita's Nephew by marriage." },
  { id: 87, difficulty: "Very Hard", question: "Same paragraph: How is Nisha related to Pooja?", options: ["Sister-in-law","Grandmother","Aunt (by marriage)","Mother"], correct: 2, explanation: "Nisha is married to Sunil, Anil's brother. Pooja, Anil's daughter, is therefore Nisha's niece, and conversely Nisha is Pooja's Aunt (by marriage)." },
  { id: 88, difficulty: "Very Hard", question: "Same paragraph: How is Mohan related to Karan?", options: ["Father","Great-grandfather","Uncle","Grandfather"], correct: 3, explanation: "Mohan → Sunil (son) → Karan (grandson). Mohan is Karan's Grandfather." },
  { id: 89, difficulty: "Very Hard", question: "Same paragraph: If Pooja marries Rohan, how would Rohan be related to Mohan?", options: ["Grandson-in-law","Son-in-law","Grandson","Nephew-in-law"], correct: 0, explanation: "Pooja is Mohan's granddaughter. Rohan, marrying Pooja, becomes Mohan's Grandson-in-law." },
  { id: 90, difficulty: "Very Hard", question: "Same paragraph: How is Kamla related to Rita?", options: ["Grandmother","Mother-in-law","Sister-in-law","Aunt"], correct: 1, explanation: "Rita is married to Anil, Kamla's son. So Kamla is Rita's Mother-in-law." },
  { id: 91, difficulty: "Very Hard", question: "Paragraph: A large family gathers for a reunion. Deepak introduces his family: 'This is my father's only brother's wife, and her son is my cousin, Aman.' How is Aman related to Deepak's father?", options: ["Brother","Cousin","Nephew","Son"], correct: 2, explanation: "Deepak's father's only brother is Deepak's uncle. That uncle's wife's son, Aman, is the uncle's own son. Since Aman's father (the uncle) is Deepak's father's brother, Aman is Deepak's father's Nephew — a brother's son is always one's nephew." },
  { id: 92, difficulty: "Very Hard", question: "Paragraph: Meena says, 'My husband's sister's daughter is married to my brother's son.' How is Meena's brother's son related to Meena's husband?", options: ["Son-in-law","Nephew","Brother-in-law","Nephew-in-law (wife's sister's daughter's husband)"], correct: 3, explanation: "Meena's husband's sister's daughter is his niece. She married Meena's brother's son. So Meena's brother's son becomes the husband's niece's husband — a Nephew-in-law relation to Meena's husband." },
  { id: 93, difficulty: "Very Hard", question: "Paragraph: Suresh says, 'My wife's brother's wife's father is the same person as my own father-in-law.' What does this imply about Suresh's wife and his wife's brother's wife?", options: ["They are sisters (same father)","They are cousins","They are unrelated","They are mother and daughter"], correct: 0, explanation: "If Suresh's father-in-law (his wife's father) is the same person as his wife's brother's wife's father, then Suresh's wife and his wife's brother's wife share the same father — meaning they are Sisters." },
  { id: 94, difficulty: "Very Hard", question: "Paragraph: Anita states, 'My son's father-in-law is my own brother.' How is Anita's son's wife related to Anita?", options: ["Cousin","Niece","Daughter","Daughter-in-law"], correct: 1, explanation: "Anita's son's father-in-law (his wife's father) is Anita's brother. So Anita's son's wife is Anita's brother's daughter — Anita's Niece (who has also become her daughter-in-law by marriage; but the blood relation asked is Niece)." },
  { id: 95, difficulty: "Very Hard", question: "Paragraph: Vikram says, 'My father and my father-in-law are brothers.' How is Vikram's wife related to Vikram by blood?", options: ["No blood relation","Niece","Cousin (they are cousins who married)","Sister"], correct: 2, explanation: "If Vikram's father and his father-in-law are brothers, then Vikram and his wife are children of brothers — making them first Cousins (a cousin marriage)." },
  { id: 96, difficulty: "Very Hard", question: "Paragraph: In the Sharma family, three brothers — Anil, Sunil, and Kapil — each married. Anil's wife's brother is Kapil's son-in-law. How is Anil's wife related to Kapil?", options: ["Sister","Daughter","No relation","Sister-in-law (and mother of his son-in-law's wife)"], correct: 3, explanation: "Anil's wife's brother married Kapil's daughter (making him Kapil's son-in-law). So Anil's wife is the sister of Kapil's son-in-law, and separately Anil's wife is already Kapil's Sister-in-law (as Anil and Kapil are brothers)." },
  { id: 97, difficulty: "Very Hard", question: "Paragraph: A family reunion includes 4 generations: Great-grandfather Mohan, his son Suresh, Suresh's son Rahul, and Rahul's son Rohit. If Mohan is 80, Suresh is 55, Rahul is 30, and Rohit is 5, how is Rohit related to Mohan, and what is the generation gap?", options: ["Great-grandson, 3 generations","Grandson, 2 generations","Great-grandson, 4 generations","Son, 1 generation"], correct: 0, explanation: "Mohan → Suresh (1) → Rahul (2) → Rohit (3). Rohit is Mohan's Great-grandson, spanning a 3-generation gap." },
  { id: 98, difficulty: "Very Hard", question: "Paragraph: In an 8-member family spanning 3 generations, it is given that no member has more than 2 children, every married couple has at least 1 child, and there are exactly 2 grandparents. If there are 2 sets of parents in the middle generation, how many grandchildren (youngest generation) are possible at minimum?", options: ["8","2 (at least 1 per couple)","4","1"], correct: 1, explanation: "With 2 couples in the middle generation and the rule that every married couple has at least 1 child, the minimum number of grandchildren is 2 (one per couple)." },
  { id: 99, difficulty: "Very Hard", question: "Paragraph: Radha introduces her family: 'My grandfather's only son (my father) has two children — myself and my brother Aman. Aman's wife Sonal has a daughter, Riya.' How is Riya related to Radha's grandfather?", options: ["Daughter","Niece","Great-granddaughter","Granddaughter"], correct: 2, explanation: "Grandfather → father (only son) → Aman (grandson) → Riya (great-granddaughter). Riya is the grandfather's Great-granddaughter." },
  { id: 100, difficulty: "Very Hard", question: "Paragraph: A complex family scenario: Ramesh's daughter Sita married Vijay. Vijay's brother Ajay married Rina, who is unrelated by blood to Ramesh's family. Ajay and Rina have a son, Karan. How is Karan related to Sita?", options: ["Nephew","Cousin","Son","No blood relation (nephew only by marriage)"], correct: 3, explanation: "Karan's father Ajay is Vijay's brother, making Karan Sita's nephew only through her husband's side (by marriage). Karan's mother Rina has no blood connection to Ramesh's family. So Karan shares No blood relation with Sita." }
];
