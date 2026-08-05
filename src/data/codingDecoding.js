// Coding-Decoding reasoning topic data for competitive exams (SSC, Bank PO, IBPS, CAT)
// Auto-structured content: theory, formulas, sample questions, and practice MCQs

export const theory = [
  {
    "title": "Letter Shifting (Forward/Backward Shift Coding)",
    "content": "**Concept:** Each letter of a word is shifted a fixed number of places forward or backward in the alphabet to form the code.\n\n**Example:** If each letter is shifted +3 (A→D, B→E...), then CAT → FDW.\n\n**Key Point:** The shift is *cyclic* — after Z, it wraps back to A. For example, with a +3 shift, X→A, Y→B, Z→C.\n\n**Tip:** Always write out the alphabet with position numbers (A=1...Z=26) to avoid mistakes near the wrap-around (X, Y, Z)."
  },
  {
    "title": "Reverse Alphabet Coding",
    "content": "**Concept:** Each letter is replaced by its mirror-image letter counting from the opposite end of the alphabet: A=Z, B=Y, C=X, D=W... and so on.\n\n**Formula:** New position = 27 − Old position (since A=1 pairs with Z=26, and 1+26=27).\n\n**Example:** COME → XLNV (C=3→24=X, O=15→12=L, M=13→14=N, E=5→22=V).\n\n**Tip:** This is the most common 'trick' pattern in exams — always check if a given example matches this rule before assuming a simple shift."
  },
  {
    "title": "Number-Letter Substitution",
    "content": "**Concept:** Each letter is represented by its position number in the alphabet (A=1, B=2, ... Z=26), or numbers are used to represent letters in reverse.\n\n**Example:** If A=1, B=2, C=3..., then CAT = 3, 1, 20.\n\n**Variation:** Sometimes the numbering starts from Z=1 (reverse numbering), so always confirm the starting point from the given example before solving.\n\n**Tip:** When a coded example is given, first check whether increasing letters give increasing or decreasing numbers to determine the direction of numbering."
  },
  {
    "title": "Symbol-based Coding",
    "content": "**Concept:** Words, letters, or numbers are represented using special symbols (#, @, $, %, *, etc.) based on a defined rule such as vowel/consonant, odd/even position, or a lookup table.\n\n**Example:** If vowels = '*' and consonants remain unchanged, APPLE → *PPL*.\n\n**Tip:** Symbol-coding questions almost always test whether you correctly classify each letter (vowel vs consonant, or odd vs even position) before assigning the symbol."
  },
  {
    "title": "Condition-based Coding",
    "content": "**Concept:** A conditional rule is applied differently depending on whether a letter is a vowel or a consonant (or based on some other property like odd/even alphabetical value).\n\n**Example:** 'If a letter is a vowel, shift +2; if a consonant, shift −1.' For CAT: C(consonant)→B, A(vowel)→C, T(consonant)→S, giving BCS.\n\n**Tip:** Write V (vowel) or C (consonant) under each letter first, then apply the respective rule — this reduces silly errors under time pressure."
  },
  {
    "title": "Positional Coding",
    "content": "**Concept:** The code of a letter depends on its position within the word, not just its identity. For instance, the 1st letter might shift +1, the 2nd letter +2, the 3rd +3, and so on.\n\n**Example:** For CAT with rule (position number = shift): C(+1)=D, A(+2)=C, T(+3)=W → DCW.\n\n**Tip:** Number each letter's position above it (1,2,3...) before applying the shift to avoid miscounting, especially in longer words."
  },
  {
    "title": "Word-based Coding",
    "content": "**Concept:** An entire word is substituted with another unrelated word, and a chain of such substitutions is given. You must trace through the chain carefully — do not assume real-world meaning.\n\n**Example:** If 'pen' = 'book', 'book' = 'pencil', 'pencil' = 'paper', then the object normally called 'pencil' is now called 'paper' in this code.\n\n**Tip:** Draw a simple substitution chain/arrow diagram; never rely on real-world logic once the code is defined — follow only the given substitutions."
  },
  {
    "title": "Mixed Letter-Number Coding",
    "content": "**Concept:** A code combines both letters and numbers — for example, odd-positioned letters remain letters while even-positioned letters become numbers (or vice versa), or letters are converted to numbers using arithmetic operations.\n\n**Example:** For BAG with rule 'odd position → keep letter, even position → position number': B(1st, letter)=B, A(2nd, number)=1, G(3rd, letter)=G → B1G.\n\n**Tip:** Identify which positions/letters follow which rule before coding the whole word."
  },
  {
    "title": "Coding in a Fictitious Language",
    "content": "**Concept:** Two or more coded sentences in an invented language are given, sharing some common words. By comparing the sentences, you identify which code word corresponds to which English word.\n\n**Example:** 'ki lo mo' = 'red car fast' and 'lo pa' = 'car blue'. Since 'lo' and 'car' are common to both, 'lo' = 'car', so 'pa' = 'blue'.\n\n**Tip:** Use elimination — match the common word first, then match the remaining words by process of elimination across all given clues."
  },
  {
    "title": "Matrix / Grid Coding",
    "content": "**Concept:** Letters are arranged in a grid (commonly 5×5), and each letter is coded using its row and column numbers (or a combined 2-digit number).\n\n**Example:** In a 5×5 grid filled row-wise with A-Y, 'C' at row 1, column 3 is coded '13' or '1-3' depending on convention.\n\n**Tip:** Always draw the grid first, fill it exactly as described (row-wise or column-wise), and double check where the grid starts (0 or 1 indexing, and where Z goes if only 25 cells are used)."
  },
  {
    "title": "Binary / Ternary Coding",
    "content": "**Concept:** Letters or numbers are coded using binary (0/1) or ternary (0/1/2) digit strings, usually based on position number converted to that base.\n\n**Example:** If A=1=00001 (5-bit binary), B=2=00010, then AB = 0000100010.\n\n**Tip:** Convert the letter's position number to the target base carefully, and confirm the number of digits/bits used from the given example (fixed-width coding is standard)."
  },
  {
    "title": "Analogy-based Coding",
    "content": "**Concept:** A worked example shows how one word is coded, and you must apply the exact same transformation rule to a new word.\n\n**Example:** If CAT = XZG (each letter reverse-coded, A=Z, B=Y...: C→X, A→Z, T→G), then by the same rule DOG = WLT.\n\n**Tip:** First determine the exact rule by comparing each letter of the example pair positionally, then apply that identical rule — do not guess a new rule for the second word."
  },
  {
    "title": "Sentence and Multi-Word Coding",
    "content": "**Concept:** An entire sentence is coded word-by-word, with code words given in the same order as (or sometimes scrambled from) the original sentence. Comparing two or more coded sentences that share common words lets you isolate the code for each individual word.\n\n**Example:** 'the cat sat down' = 'mx nx ox px' — matching position-by-position, 'sat' (3rd word) = 'ox' (3rd code word).\n\n**Tip:** When codes are NOT given in the same order as the sentence, use overlapping/common words across multiple coded sentences to pin down each word's code by elimination."
  }
];

export const formulas = [
  {
    "name": "Forward Shift",
    "formula": "New letter position = (Old position + n − 1) mod 26 + 1",
    "note": "Used when a letter moves 'n' steps forward, e.g. A→C means n=2. Wraps around after Z back to A."
  },
  {
    "name": "Backward Shift",
    "formula": "New letter position = (Old position − n − 1) mod 26 + 1",
    "note": "Used when a letter moves 'n' steps backward, e.g. C→A means n=2. Wraps around before A back to Z."
  },
  {
    "name": "Reverse Alphabet Pairing",
    "formula": "Opposite position = 27 − Position",
    "note": "Gives the mirror letter: A(1)↔Z(26), B(2)↔Y(25), M(13)↔N(14). This is the single most useful formula for reverse-coding questions."
  },
  {
    "name": "Alphabet Position Value",
    "formula": "A=1, B=2, C=3, ... Z=26",
    "note": "The base lookup table for almost all coding-decoding problems. Memorize positions of at least every 5th letter (E=5, J=10, O=15, T=20, Y=25) for speed."
  },
  {
    "name": "Position + Opposite = 27 Rule",
    "formula": "Position(letter) + Position(opposite letter) = 27",
    "note": "Quick way to find a letter's reverse-coded partner without writing the full alphabet: e.g. for G(7), opposite = 27−7 = 20 = T."
  },
  {
    "name": "Vowel Positions",
    "formula": "A=1, E=5, I=9, O=15, U=21",
    "note": "Memorize these five values — vowel-based conditional coding questions rely on quickly identifying and computing with these."
  },
  {
    "name": "Word Length Coding",
    "formula": "Code = number of letters in the word",
    "note": "Simple pattern: CAT=3, DOOR=4, ELEPHANT=8. Watch for repeated letters — they are still counted individually."
  },
  {
    "name": "Sum of Positions",
    "formula": "Code = Σ Position(letter) for all letters in word",
    "note": "Add up the alphabet values of every letter: CAT = 3+1+20 = 24."
  },
  {
    "name": "Alternating Shift Rule",
    "formula": "Odd positions: +a; Even positions: −b (or vice versa)",
    "note": "Common in medium/hard questions — always confirm direction (odd vs even) using the solved example first."
  },
  {
    "name": "Cyclic Wrap Rule",
    "formula": "If position > 26, subtract 26; if position < 1, add 26",
    "note": "Essential for shifts near the boundary letters (W, X, Y, Z, A, B, C)."
  },
  {
    "name": "First-Last Letter Swap",
    "formula": "Code = Last letter + Middle letters (unchanged order) + First letter",
    "note": "E.g. HELP → PELH. The middle letters retain their original sequence."
  },
  {
    "name": "Word Reversal",
    "formula": "Code = letters of the word written in reverse sequence",
    "note": "CAR → RAC. Do not confuse this with 'Reverse Alphabet Coding' — this reverses letter order, not letter identity."
  },
  {
    "name": "Grid Row-Column Formula",
    "formula": "Cell(letter) = (⌊(Position−1)/columns⌋, (Position−1) mod columns)",
    "note": "For a grid with a fixed number of columns, this gives 0-indexed (row, column) for any letter based on its position in the fill order."
  },
  {
    "name": "Binary Conversion of Position",
    "formula": "Position → base-2 representation, padded to fixed width (usually 5 bits since 26 < 32)",
    "note": "E.g. A=1=00001, Z=26=11010. Always confirm bit-width from the given example."
  },
  {
    "name": "Double Operation Rule",
    "formula": "Apply Operation 1 fully to the word, then apply Operation 2 to the result",
    "note": "Order matters! Reverse-then-shift gives a different result than shift-then-reverse."
  },
  {
    "name": "Common-Word Elimination (Sentence Coding)",
    "formula": "If two coded sentences share a code word, that code word = the common English word",
    "note": "The core technique for solving fictitious-language and multi-word sentence coding problems."
  },
  {
    "name": "Analogy Transformation Rule",
    "formula": "Determine rule R from (Word1 → Code1); apply same R to Word2 → Code2",
    "note": "Always verify R against EVERY letter of Word1/Code1 before applying it, since a rule based on only 1-2 letters may be coincidental."
  },
  {
    "name": "Position-Dependent Shift Formula",
    "formula": "Shift for nth letter = f(n), e.g. f(n) = n, or f(n) = n mod k",
    "note": "Used in positional coding — the amount of shift itself depends on where the letter sits in the word."
  },
  {
    "name": "Digit Sum / Product Rule (Number Coding)",
    "formula": "Code = sum or product of digits of the given number",
    "note": "Used in pattern-based number coding; also check if digits are simply rearranged (ascending/descending) instead of combined arithmetically."
  },
  {
    "name": "Odd-Even Position Rule",
    "formula": "Odd position (1st, 3rd, 5th...) → Rule A; Even position (2nd, 4th...) → Rule B",
    "note": "A very common structure combining two different sub-rules based on a letter's position parity within the word."
  }
];

export const sampleQuestions = [
  {
    "id": 1,
    "difficulty": "Easy",
    "question": "If each letter of the word 'BOOK' is moved 2 steps forward in the alphabet, what will be the new word?",
    "solution": "B(2)+2=D(4), O(15)+2=Q(17), O(15)+2=Q(17), K(11)+2=M(13). So B→D, O→Q, O→Q, K→M.",
    "answer": "DQQM"
  },
  {
    "id": 2,
    "difficulty": "Easy",
    "question": "In a code, A is written as Z, B as Y, C as X, and so on. How will 'MANGO' be written in that code?",
    "solution": "Using Position + Opposite = 27: M(13)→27−13=14=N, A(1)→26=Z, N(14)→13=M, G(7)→20=T, O(15)→12=L.",
    "answer": "NZMTL"
  },
  {
    "id": 3,
    "difficulty": "Medium",
    "question": "If in a certain code, 'TABLE' is written as 'UBCMF', what is the coding rule, and how would 'CHAIR' be written?",
    "solution": "Compare T→U (+1), A→B (+1), B→C (+1), L→M (+1), E→F (+1). The rule is: shift every letter forward by 1. Applying to CHAIR: C→D, H→I, A→B, I→J, R→S.",
    "answer": "DIBJS"
  },
  {
    "id": 4,
    "difficulty": "Medium",
    "question": "If 'PEN' is coded as '16-5-14', what coding scheme is used, and what is the code for 'CUP'?",
    "solution": "P=16, E=5, N=14 — these are the alphabet position numbers (A=1...Z=26). For CUP: C=3, U=21, P=16.",
    "answer": "3-21-16"
  },
  {
    "id": 5,
    "difficulty": "Medium",
    "question": "If 'sky is blue' is coded as 'ra ta pa' and 'grass is green' is coded as 'la ta ka', what is the code for 'is'?",
    "solution": "The word 'is' is common to both sentences. Comparing both codes, 'ta' is the code word common to both, matching 'is' in both sentences.",
    "answer": "ta"
  },
  {
    "id": 6,
    "difficulty": "Hard",
    "question": "In a certain code, the 1st letter of a word is shifted +1, the 2nd letter +2, the 3rd letter +3, and so on. How is 'CAT' coded?",
    "solution": "C is 1st letter: C(3)+1=D(4). A is 2nd letter: A(1)+2=C(3). T is 3rd letter: T(20)+3=W(23).",
    "answer": "DCW"
  },
  {
    "id": 7,
    "difficulty": "Hard",
    "question": "If every vowel in a word is shifted forward by 2 and every consonant is shifted backward by 1, how is 'GARDEN' coded?",
    "solution": "G(consonant)-1=F, A(vowel)+2=C, R(consonant)-1=Q, D(consonant)-1=C, E(vowel)+2=G, N(consonant)-1=M.",
    "answer": "FCQCGM"
  },
  {
    "id": 8,
    "difficulty": "Hard",
    "question": "A word is first reversed, and then each letter is shifted forward by 2. How is 'PLANT' coded?",
    "solution": "Reverse PLANT → TNALP. Then shift each letter +2: T(20)+2=V(22), N(14)+2=P(16), A(1)+2=C(3), L(12)+2=N(14), P(16)+2=R(18).",
    "answer": "VPCNR"
  },
  {
    "id": 9,
    "difficulty": "Very Hard",
    "question": "In a code, X@Y means X>Y, X#Y means X<Y, and X$Y means X=Y. If A@B, B#C, and C$D, what is the relationship between A and D?",
    "solution": "A@B means A>B. B#C means B<C, so C>B. C$D means C=D. From A>B and C=D>B, we cannot establish a fixed order between A and D.",
    "answer": "Cannot be determined"
  },
  {
    "id": 10,
    "difficulty": "Very Hard",
    "question": "In a fictitious language, 'ki lo mo' means 'red car fast' and 'lo pa' means 'car blue'. What is the code for 'blue'?",
    "solution": "The word 'car' is common to both statements, and 'lo' is the code word common to both — so 'lo' = 'car'. That leaves 'pa' in statement 2 to correspond to 'blue'.",
    "answer": "pa"
  }
];

export const easyMcqQuestions = [
  {
    "id": 1,
    "difficulty": "Easy",
    "question": "If each letter of the word is replaced by the next letter of the alphabet, how will 'CAT' be coded?",
    "options": [
      "UBD",
      "ECV",
      "DBU",
      "BZS"
    ],
    "correct": 2,
    "explanation": "Each letter is shifted forward by 1: C→D, A→B, T→U. So CAT → DBU."
  },
  {
    "id": 2,
    "difficulty": "Easy",
    "question": "In a certain code, each letter is moved 2 steps forward in the alphabet. How is 'CAT' written in that code?",
    "options": [
      "DBU",
      "ECV",
      "FDW",
      "AYR"
    ],
    "correct": 1,
    "explanation": "Each letter shifted forward by 2: C→E, A→C, T→V. So CAT → ECV."
  },
  {
    "id": 3,
    "difficulty": "Easy",
    "question": "If each letter is replaced by the previous letter of the alphabet, how is 'CAT' coded?",
    "options": [
      "ECV",
      "AYR",
      "DBU",
      "BZS"
    ],
    "correct": 3,
    "explanation": "Each letter shifted backward by 1: C→B, A→Z, T→S. So CAT → BZS."
  },
  {
    "id": 4,
    "difficulty": "Easy",
    "question": "Each letter of a word is moved 2 steps backward in the alphabet. How will 'CAT' be written?",
    "options": [
      "ZXQ",
      "AYR",
      "ECV",
      "BZS"
    ],
    "correct": 1,
    "explanation": "Each letter shifted backward by 2: C→A, A→Y, T→R. So CAT → AYR."
  },
  {
    "id": 5,
    "difficulty": "Easy",
    "question": "In a code, A is written as Z, B as Y, and so on. How will 'COME' be written in that code?",
    "options": [
      "XLNV",
      "EMOC",
      "DPNF",
      "WKMU"
    ],
    "correct": 0,
    "explanation": "Each letter is replaced with its mirror (position + opposite = 27): C(3)→X(24), O(15)→L(12), M(13)→N(14), E(5)→V(22). So COME → XLNV."
  },
  {
    "id": 6,
    "difficulty": "Easy",
    "question": "If each letter of a word is replaced by its position number in the alphabet (A=1, B=2...), how is 'CAB' coded?",
    "options": [
      "2-1-20",
      "3-1-16",
      "4-2-3",
      "3-1-2"
    ],
    "correct": 3,
    "explanation": "C=3, A=1, B=2. So CAB → 3-1-2."
  },
  {
    "id": 7,
    "difficulty": "Easy",
    "question": "If 'pen' is called 'book', 'book' is called 'pencil', and 'pencil' is called 'paper', with what does a person write?",
    "options": [
      "pen",
      "book",
      "pencil",
      "paper"
    ],
    "correct": 2,
    "explanation": "The physical object used for writing is normally called 'pencil'. In this code, 'pencil' is renamed 'paper', so the object one writes with is called 'paper' — but the ORIGINAL writing tool's new name is asked, hence the correct code-name is 'pencil'."
  },
  {
    "id": 8,
    "difficulty": "Easy",
    "question": "If A=1, B=2, C=3 ... Z=26, then what is the code for 'CAT'?",
    "options": [
      "2-1-20",
      "4-2-21",
      "3-1-20",
      "3-1-16"
    ],
    "correct": 2,
    "explanation": "C=3, A=1, T=20. So CAT = 3-1-20."
  },
  {
    "id": 9,
    "difficulty": "Easy",
    "question": "If the first and last letters of a word are interchanged, how will 'HELP' be written?",
    "options": [
      "PLEH",
      "PELH",
      "HELP",
      "IFMQ"
    ],
    "correct": 1,
    "explanation": "Swap first (H) and last (P), keep the middle letters: HELP → PELH."
  },
  {
    "id": 10,
    "difficulty": "Easy",
    "question": "If every vowel in a word is replaced by the next vowel in the sequence A,E,I,O,U (cyclically), how is 'AIDE' coded?",
    "options": [
      "EDIA",
      "BJEF",
      "BJDF",
      "EODI"
    ],
    "correct": 3,
    "explanation": "A→E, I→O, D stays (consonant), E→A. So AIDE → EODI."
  },
  {
    "id": 11,
    "difficulty": "Easy",
    "question": "If every consonant is moved 1 step forward and vowels remain unchanged, how is 'CAT' coded?",
    "options": [
      "CBT",
      "DAU",
      "UAD",
      "DBU"
    ],
    "correct": 1,
    "explanation": "C→D (consonant+1), A stays (vowel), T→U (consonant+1). So CAT → DAU."
  },
  {
    "id": 12,
    "difficulty": "Easy",
    "question": "If the letters of a word are written in reverse order, how is 'CAR' coded?",
    "options": [
      "RAC",
      "CAR",
      "XZI",
      "DBS"
    ],
    "correct": 0,
    "explanation": "Reversing the order of letters: CAR → RAC."
  },
  {
    "id": 13,
    "difficulty": "Easy",
    "question": "Each letter of a word is shifted 3 places forward. How is 'MAT' coded?",
    "options": [
      "OCV",
      "QEX",
      "PDW",
      "JXQ"
    ],
    "correct": 2,
    "explanation": "M→P, A→D, T→W. So MAT → PDW."
  },
  {
    "id": 14,
    "difficulty": "Easy",
    "question": "Each letter of a word is shifted 3 places backward. How is 'MAT' coded?",
    "options": [
      "IWP",
      "KYR",
      "PDW",
      "JXQ"
    ],
    "correct": 3,
    "explanation": "M→J, A→X, T→Q. So MAT → JXQ."
  },
  {
    "id": 15,
    "difficulty": "Easy",
    "question": "If each letter is coded as twice its position number in the alphabet, how is 'CAB' coded?",
    "options": [
      "3-1-2",
      "6-2-4",
      "9-3-6",
      "7-3-5"
    ],
    "correct": 1,
    "explanation": "C=3→6, A=1→2, B=2→4. So CAB → 6-2-4."
  },
  {
    "id": 16,
    "difficulty": "Easy",
    "question": "If every vowel in a word is replaced with '*', how is 'APPLE' coded?",
    "options": [
      "#PPL#",
      "*PPL*",
      "A**LE",
      "APPLE"
    ],
    "correct": 1,
    "explanation": "A→*, P,P,L stay unchanged, E→*. So APPLE → *PPL*."
  },
  {
    "id": 17,
    "difficulty": "Easy",
    "question": "In a word, the 1st, 3rd, 5th... letters are shifted +1 and the 2nd, 4th... letters are shifted -1. How is 'LEMON' coded?",
    "options": [
      "KDLNM",
      "KFLPM",
      "MFNPO",
      "MDNNO"
    ],
    "correct": 3,
    "explanation": "L(+1)=M, E(-1)=D, M(+1)=N, O(-1)=N, N(+1)=O. So LEMON → MDNNO."
  },
  {
    "id": 18,
    "difficulty": "Easy",
    "question": "If the code for a word is formed by moving its last letter to the front (e.g. STAR → RSTA), how is 'CHAIR' coded?",
    "options": [
      "RCHAI",
      "ICHAR",
      "RCHIA",
      "CHAIR"
    ],
    "correct": 0,
    "explanation": "Move the last letter 'R' to the front and keep the rest in order: CHAIR → RCHAI."
  },
  {
    "id": 19,
    "difficulty": "Easy",
    "question": "If a word is coded by the number of letters it contains (CAT=3, DOOR=4), what is the code for 'ELEPHANT'?",
    "options": [
      "7",
      "8",
      "9",
      "6"
    ],
    "correct": 1,
    "explanation": "'ELEPHANT' has 8 letters: E-L-E-P-H-A-N-T. So the code is 8."
  },
  {
    "id": 20,
    "difficulty": "Easy",
    "question": "If a word is coded as the sum of the alphabetical positions of its letters, what is the code for 'CAT' (A=1,...,Z=26)?",
    "options": [
      "23",
      "25",
      "24",
      "26"
    ],
    "correct": 2,
    "explanation": "C=3, A=1, T=20. Sum = 3+1+20 = 24."
  },
  {
    "id": 21,
    "difficulty": "Medium",
    "question": "If the 1st letter of a word is shifted +1, the 2nd letter +2, the 3rd letter +3 (and so on), how is 'CAT' coded?",
    "options": [
      "ECV",
      "DBU",
      "EDX",
      "DCW"
    ],
    "correct": 3,
    "explanation": "Letter 1 +1, letter 2 +2, letter 3 +3: C+1=D, A+2=C, T+3=W. So CAT → DCW."
  },
  {
    "id": 22,
    "difficulty": "Medium",
    "question": "If the 1st letter of a word is shifted +1, the 2nd letter +2, the 3rd letter +3 (and so on), how is 'DOG' coded?",
    "options": [
      "FRK",
      "EQJ",
      "FQI",
      "EPH"
    ],
    "correct": 1,
    "explanation": "Letter 1 +1, letter 2 +2, letter 3 +3: D+1=E, O+2=Q, G+3=J. So DOG → EQJ."
  },
  {
    "id": 23,
    "difficulty": "Medium",
    "question": "If the 1st letter of a word is shifted +1, the 2nd letter +2, the 3rd letter +3 (and so on), how is 'BAT' coded?",
    "options": [
      "CBU",
      "CCW",
      "DCV",
      "DDX"
    ],
    "correct": 1,
    "explanation": "Letter 1 +1, letter 2 +2, letter 3 +3: B+1=C, A+2=C, T+3=W. So BAT → CCW."
  },
  {
    "id": 24,
    "difficulty": "Medium",
    "question": "If the 1st letter of a word is shifted +1, the 2nd letter +2, the 3rd letter +3 (and so on), how is 'SUN' coded?",
    "options": [
      "UXR",
      "UWP",
      "TVO",
      "TWQ"
    ],
    "correct": 3,
    "explanation": "Letter 1 +1, letter 2 +2, letter 3 +3: S+1=T, U+2=W, N+3=Q. So SUN → TWQ."
  },
  {
    "id": 25,
    "difficulty": "Medium",
    "question": "If the 1st letter of a word is shifted +1, the 2nd letter +2, the 3rd letter +3 (and so on), how is 'PEN' coded?",
    "options": [
      "RGP",
      "QGQ",
      "RHR",
      "QFO"
    ],
    "correct": 1,
    "explanation": "Letter 1 +1, letter 2 +2, letter 3 +3: P+1=Q, E+2=G, N+3=Q. So PEN → QGQ."
  },
  {
    "id": 26,
    "difficulty": "Medium",
    "question": "If the 1st letter of a word is shifted +1, the 2nd letter +2, the 3rd letter +3 (and so on), how is 'CUP' coded?",
    "options": [
      "DWS",
      "EXT",
      "DVQ",
      "EWR"
    ],
    "correct": 0,
    "explanation": "Letter 1 +1, letter 2 +2, letter 3 +3: C+1=D, U+2=W, P+3=S. So CUP → DWS."
  },
  {
    "id": 27,
    "difficulty": "Medium",
    "question": "If the 1st letter of a word is shifted +1, the 2nd letter +2, the 3rd letter +3 (and so on), how is 'BOX' coded?",
    "options": [
      "CPY",
      "DQZ",
      "CQA",
      "DRB"
    ],
    "correct": 2,
    "explanation": "Letter 1 +1, letter 2 +2, letter 3 +3: B+1=C, O+2=Q, X+3=A. So BOX → CQA."
  },
  {
    "id": 28,
    "difficulty": "Medium",
    "question": "If the 1st letter of a word is shifted +1, the 2nd letter +2, the 3rd letter +3 (and so on), how is 'KEY' coded?",
    "options": [
      "MGA",
      "LFZ",
      "MHC",
      "LGB"
    ],
    "correct": 3,
    "explanation": "Letter 1 +1, letter 2 +2, letter 3 +3: K+1=L, E+2=G, Y+3=B. So KEY → LGB."
  },
  {
    "id": 29,
    "difficulty": "Medium",
    "question": "If the 1st letter of a word is shifted +1, the 2nd letter +2, the 3rd letter +3 (and so on), how is 'MAP' coded?",
    "options": [
      "ODT",
      "NCS",
      "OCR",
      "NBQ"
    ],
    "correct": 1,
    "explanation": "Letter 1 +1, letter 2 +2, letter 3 +3: M+1=N, A+2=C, P+3=S. So MAP → NCS."
  },
  {
    "id": 30,
    "difficulty": "Medium",
    "question": "If the 1st letter of a word is shifted +1, the 2nd letter +2, the 3rd letter +3 (and so on), how is 'TEN' coded?",
    "options": [
      "UGQ",
      "UFO",
      "VHR",
      "VGP"
    ],
    "correct": 0,
    "explanation": "Letter 1 +1, letter 2 +2, letter 3 +3: T+1=U, E+2=G, N+3=Q. So TEN → UGQ."
  },
  {
    "id": 31,
    "difficulty": "Medium",
    "question": "Each letter of a word is first replaced by its reverse-alphabet letter (A=Z, B=Y...) and then shifted forward by 1. How is 'STAR' coded?",
    "options": [
      "IHAJ",
      "TUBS",
      "HGZI",
      "JIBK"
    ],
    "correct": 0,
    "explanation": "First reverse each letter (A↔Z, B↔Y...), then shift the result forward by 1: STAR → HGZI → IHAJ."
  },
  {
    "id": 32,
    "difficulty": "Medium",
    "question": "Each letter of a word is first replaced by its reverse-alphabet letter (A=Z, B=Y...) and then shifted forward by 2. How is 'MOON' coded?",
    "options": [
      "OQQP",
      "PNNO",
      "QOOP",
      "NLLM"
    ],
    "correct": 1,
    "explanation": "First reverse each letter (A↔Z, B↔Y...), then shift the result forward by 2: MOON → NLLM → PNNO."
  },
  {
    "id": 33,
    "difficulty": "Medium",
    "question": "Each letter of a word is first replaced by its reverse-alphabet letter (A=Z, B=Y...) and then shifted forward by 3. How is 'LIME' coded?",
    "options": [
      "SVRZ",
      "ORNV",
      "RUQY",
      "OLPH"
    ],
    "correct": 2,
    "explanation": "First reverse each letter (A↔Z, B↔Y...), then shift the result forward by 3: LIME → ORNV → RUQY."
  },
  {
    "id": 34,
    "difficulty": "Medium",
    "question": "Each letter of a word is first replaced by its reverse-alphabet letter (A=Z, B=Y...) and then shifted forward by 1. How is 'ROSE' coded?",
    "options": [
      "ILHV",
      "SPTF",
      "JMIW",
      "KNJX"
    ],
    "correct": 2,
    "explanation": "First reverse each letter (A↔Z, B↔Y...), then shift the result forward by 1: ROSE → ILHV → JMIW."
  },
  {
    "id": 35,
    "difficulty": "Medium",
    "question": "Each letter of a word is first replaced by its reverse-alphabet letter (A=Z, B=Y...) and then shifted forward by 2. How is 'WIND' coded?",
    "options": [
      "YKPF",
      "DRMW",
      "GUPZ",
      "FTOY"
    ],
    "correct": 3,
    "explanation": "First reverse each letter (A↔Z, B↔Y...), then shift the result forward by 2: WIND → DRMW → FTOY."
  },
  {
    "id": 36,
    "difficulty": "Medium",
    "question": "Each letter of a word is first replaced by its reverse-alphabet letter (A=Z, B=Y...) and then shifted forward by 3. How is 'FIRE' coded?",
    "options": [
      "YVMZ",
      "XULY",
      "ILUH",
      "URIV"
    ],
    "correct": 1,
    "explanation": "First reverse each letter (A↔Z, B↔Y...), then shift the result forward by 3: FIRE → URIV → XULY."
  },
  {
    "id": 37,
    "difficulty": "Medium",
    "question": "Each letter of a word is first replaced by its reverse-alphabet letter (A=Z, B=Y...) and then shifted forward by 1. How is 'LAKE' coded?",
    "options": [
      "PAQW",
      "OZPV",
      "QBRX",
      "MBLF"
    ],
    "correct": 0,
    "explanation": "First reverse each letter (A↔Z, B↔Y...), then shift the result forward by 1: LAKE → OZPV → PAQW."
  },
  {
    "id": 38,
    "difficulty": "Medium",
    "question": "Each letter of a word is first replaced by its reverse-alphabet letter (A=Z, B=Y...) and then shifted forward by 2. How is 'DUNE' coded?",
    "options": [
      "YHOX",
      "FWPG",
      "WFMV",
      "ZIPY"
    ],
    "correct": 0,
    "explanation": "First reverse each letter (A↔Z, B↔Y...), then shift the result forward by 2: DUNE → WFMV → YHOX."
  },
  {
    "id": 39,
    "difficulty": "Medium",
    "question": "Each letter of a word is first replaced by its reverse-alphabet letter (A=Z, B=Y...) and then shifted forward by 3. How is 'WAVE' coded?",
    "options": [
      "ZDYH",
      "HDIZ",
      "DZEV",
      "GCHY"
    ],
    "correct": 3,
    "explanation": "First reverse each letter (A↔Z, B↔Y...), then shift the result forward by 3: WAVE → DZEV → GCHY."
  },
  {
    "id": 40,
    "difficulty": "Medium",
    "question": "Each letter of a word is first replaced by its reverse-alphabet letter (A=Z, B=Y...) and then shifted forward by 1. How is 'LEAF' coded?",
    "options": [
      "MFBG",
      "QXBW",
      "PWAV",
      "OVZU"
    ],
    "correct": 2,
    "explanation": "First reverse each letter (A↔Z, B↔Y...), then shift the result forward by 1: LEAF → OVZU → PWAV."
  },
  {
    "id": 41,
    "difficulty": "Medium",
    "question": "If every vowel in a word is shifted forward by 2 and every consonant is shifted backward by 1, how is 'GARDEN' coded?",
    "options": [
      "HBSEFO",
      "IZTFDP",
      "FCQCGM",
      "FZQCDM"
    ],
    "correct": 2,
    "explanation": "Vowels +2, consonants -1: GARDEN → FCQCGM."
  },
  {
    "id": 42,
    "difficulty": "Medium",
    "question": "If every vowel in a word is shifted forward by 2 and every consonant is shifted backward by 1, how is 'WINDOW' coded?",
    "options": [
      "VHMCNV",
      "XJOEPX",
      "YHPFNY",
      "VKMCQV"
    ],
    "correct": 3,
    "explanation": "Vowels +2, consonants -1: WINDOW → VKMCQV."
  },
  {
    "id": 43,
    "difficulty": "Medium",
    "question": "If every vowel in a word is shifted forward by 2 and every consonant is shifted backward by 1, how is 'MARKET' coded?",
    "options": [
      "LZQJDS",
      "LCQJGS",
      "OZTMDV",
      "NBSLFU"
    ],
    "correct": 1,
    "explanation": "Vowels +2, consonants -1: MARKET → LCQJGS."
  },
  {
    "id": 44,
    "difficulty": "Medium",
    "question": "If every vowel in a word is shifted forward by 2 and every consonant is shifted backward by 1, how is 'SCHOOL' coded?",
    "options": [
      "RBGQQK",
      "TDIPPM",
      "RBGNNK",
      "UEJNNN"
    ],
    "correct": 0,
    "explanation": "Vowels +2, consonants -1: SCHOOL → RBGQQK."
  },
  {
    "id": 45,
    "difficulty": "Medium",
    "question": "If every vowel in a word is shifted forward by 2 and every consonant is shifted backward by 1, how is 'FRIEND' coded?",
    "options": [
      "EQKGMC",
      "HTHDPF",
      "GSJFOE",
      "EQHDMC"
    ],
    "correct": 0,
    "explanation": "Vowels +2, consonants -1: FRIEND → EQKGMC."
  },
  {
    "id": 46,
    "difficulty": "Medium",
    "question": "If every vowel in a word is shifted forward by 2 and every consonant is shifted backward by 1, how is 'MOTHER' coded?",
    "options": [
      "ONVJDT",
      "LNSGDQ",
      "NPUIFS",
      "LQSGGQ"
    ],
    "correct": 3,
    "explanation": "Vowels +2, consonants -1: MOTHER → LQSGGQ."
  },
  {
    "id": 47,
    "difficulty": "Medium",
    "question": "If every vowel in a word is shifted forward by 2 and every consonant is shifted backward by 1, how is 'FATHER' coded?",
    "options": [
      "HZVJDT",
      "EZSGDQ",
      "ECSGGQ",
      "GBUIFS"
    ],
    "correct": 2,
    "explanation": "Vowels +2, consonants -1: FATHER → ECSGGQ."
  },
  {
    "id": 48,
    "difficulty": "Medium",
    "question": "If every vowel in a word is shifted forward by 2 and every consonant is shifted backward by 1, how is 'WINTER' coded?",
    "options": [
      "XJOUFS",
      "VHMSDQ",
      "VKMSGQ",
      "YHPVDT"
    ],
    "correct": 2,
    "explanation": "Vowels +2, consonants -1: WINTER → VKMSGQ."
  },
  {
    "id": 49,
    "difficulty": "Medium",
    "question": "If every vowel in a word is shifted forward by 2 and every consonant is shifted backward by 1, how is 'SUMMER' coded?",
    "options": [
      "RTLLDQ",
      "TVNNFS",
      "UTOODT",
      "RWLLGQ"
    ],
    "correct": 3,
    "explanation": "Vowels +2, consonants -1: SUMMER → RWLLGQ."
  },
  {
    "id": 50,
    "difficulty": "Medium",
    "question": "If every vowel in a word is shifted forward by 2 and every consonant is shifted backward by 1, how is 'BASKET' coded?",
    "options": [
      "AZRJDS",
      "ACRJGS",
      "DZUMDV",
      "CBTLFU"
    ],
    "correct": 1,
    "explanation": "Vowels +2, consonants -1: BASKET → ACRJGS."
  },
  {
    "id": 51,
    "difficulty": "Medium",
    "question": "If 'sky is blue' is coded as 'ra ta pa', what is the code for 'blue'?",
    "options": [
      "pa",
      "pa_3",
      "ra",
      "ta"
    ],
    "correct": 0,
    "explanation": "The word 'blue' occupies position 3 in the sentence, matching code word 'pa' at the same position."
  },
  {
    "id": 52,
    "difficulty": "Medium",
    "question": "If 'fish can swim' is coded as 'mo lo do', what is the code for 'swim'?",
    "options": [
      "do",
      "lo",
      "mo",
      "do_3"
    ],
    "correct": 0,
    "explanation": "The word 'swim' occupies position 3 in the sentence, matching code word 'do' at the same position."
  },
  {
    "id": 53,
    "difficulty": "Medium",
    "question": "If 'sun gives light' is coded as 'ka na ba', what is the code for 'light'?",
    "options": [
      "na",
      "ba_3",
      "ka",
      "ba"
    ],
    "correct": 3,
    "explanation": "The word 'light' occupies position 3 in the sentence, matching code word 'ba' at the same position."
  },
  {
    "id": 54,
    "difficulty": "Medium",
    "question": "If 'dogs love bones' is coded as 'zi yi xi', what is the code for 'love'?",
    "options": [
      "xi",
      "yi_3",
      "yi",
      "zi"
    ],
    "correct": 2,
    "explanation": "The word 'love' occupies position 2 in the sentence, matching code word 'yi' at the same position."
  },
  {
    "id": 55,
    "difficulty": "Medium",
    "question": "If 'birds can fly' is coded as 'qu wu ru', what is the code for 'fly'?",
    "options": [
      "qu",
      "ru_3",
      "ru",
      "wu"
    ],
    "correct": 2,
    "explanation": "The word 'fly' occupies position 3 in the sentence, matching code word 'ru' at the same position."
  },
  {
    "id": 56,
    "difficulty": "Medium",
    "question": "Letters are arranged in a 5x5 grid (A-Y, row-major). Each letter is coded as (row)(column). How is 'CAT' coded using this grid?",
    "options": [
      "13-11-45",
      "45-11-13",
      "31-11-54",
      "14-12-46"
    ],
    "correct": 0,
    "explanation": "The grid is filled row-wise A-Y in 5 rows of 5. Locate each letter's (row, column): CAT → 13-11-45."
  },
  {
    "id": 57,
    "difficulty": "Medium",
    "question": "Letters are arranged in a 5x5 grid (A-Y, row-major). Each letter is coded as (row)(column). How is 'DOG' coded using this grid?",
    "options": [
      "22-35-14",
      "15-36-23",
      "41-53-22",
      "14-35-22"
    ],
    "correct": 3,
    "explanation": "The grid is filled row-wise A-Y in 5 rows of 5. Locate each letter's (row, column): DOG → 14-35-22."
  },
  {
    "id": 58,
    "difficulty": "Medium",
    "question": "Letters are arranged in a 5x5 grid (A-Y, row-major). Each letter is coded as (row)(column). How is 'MAP' coded using this grid?",
    "options": [
      "33-11-41",
      "34-12-42",
      "41-11-33",
      "33-11-14"
    ],
    "correct": 0,
    "explanation": "The grid is filled row-wise A-Y in 5 rows of 5. Locate each letter's (row, column): MAP → 33-11-41."
  },
  {
    "id": 59,
    "difficulty": "Medium",
    "question": "Letters are arranged in a 5x5 grid (A-Y, row-major). Each letter is coded as (row)(column). How is 'SIR' coded using this grid?",
    "options": [
      "44-42-34",
      "44-24-43",
      "43-24-44",
      "45-25-44"
    ],
    "correct": 1,
    "explanation": "The grid is filled row-wise A-Y in 5 rows of 5. Locate each letter's (row, column): SIR → 44-24-43."
  },
  {
    "id": 60,
    "difficulty": "Medium",
    "question": "Letters are arranged in a 5x5 grid (A-Y, row-major). Each letter is coded as (row)(column). How is 'LOT' coded using this grid?",
    "options": [
      "45-35-32",
      "23-53-54",
      "33-36-46",
      "32-35-45"
    ],
    "correct": 3,
    "explanation": "The grid is filled row-wise A-Y in 5 rows of 5. Locate each letter's (row, column): LOT → 32-35-45."
  },
  {
    "id": 61,
    "difficulty": "Medium",
    "question": "In a code, odd-positioned letters (1st, 3rd...) stay as letters, but even-positioned letters (2nd, 4th...) are replaced by their position number. How is 'BAG' coded?",
    "options": [
      "BAG",
      "2A7",
      "B1G",
      "217"
    ],
    "correct": 2,
    "explanation": "Letters at odd positions remain unchanged; letters at even positions become numbers: BAG → B1G."
  },
  {
    "id": 62,
    "difficulty": "Medium",
    "question": "In a code, odd-positioned letters (1st, 3rd...) stay as letters, but even-positioned letters (2nd, 4th...) are replaced by their position number. How is 'CUP' coded?",
    "options": [
      "32116",
      "3U16",
      "C21P",
      "CUP"
    ],
    "correct": 2,
    "explanation": "Letters at odd positions remain unchanged; letters at even positions become numbers: CUP → C21P."
  },
  {
    "id": 63,
    "difficulty": "Medium",
    "question": "In a code, odd-positioned letters (1st, 3rd...) stay as letters, but even-positioned letters (2nd, 4th...) are replaced by their position number. How is 'FAN' coded?",
    "options": [
      "F1N",
      "6114",
      "FAN",
      "6A14"
    ],
    "correct": 0,
    "explanation": "Letters at odd positions remain unchanged; letters at even positions become numbers: FAN → F1N."
  },
  {
    "id": 64,
    "difficulty": "Medium",
    "question": "In a code, odd-positioned letters (1st, 3rd...) stay as letters, but even-positioned letters (2nd, 4th...) are replaced by their position number. How is 'JAM' coded?",
    "options": [
      "10113",
      "10A13",
      "JAM",
      "J1M"
    ],
    "correct": 3,
    "explanation": "Letters at odd positions remain unchanged; letters at even positions become numbers: JAM → J1M."
  },
  {
    "id": 65,
    "difficulty": "Medium",
    "question": "In a code, odd-positioned letters (1st, 3rd...) stay as letters, but even-positioned letters (2nd, 4th...) are replaced by their position number. How is 'LOG' coded?",
    "options": [
      "L15G",
      "LOG",
      "12O7",
      "12157"
    ],
    "correct": 0,
    "explanation": "Letters at odd positions remain unchanged; letters at even positions become numbers: LOG → L15G."
  },
  {
    "id": 66,
    "difficulty": "Medium",
    "question": "Each letter's position number is increased by its position in the word (1st letter +1, 2nd +2, 3rd +3). How is 'RUN' coded numerically?",
    "options": [
      "17-19-11",
      "19-23-17",
      "18-21-14",
      "19-23-17_3"
    ],
    "correct": 1,
    "explanation": "Add the position-in-word to each letter's alphabet value: R(18)+1=19, U(21)+2=23, N(14)+3=17."
  },
  {
    "id": 67,
    "difficulty": "Medium",
    "question": "Each letter's position number is increased by its position in the word (1st letter +1, 2nd +2, 3rd +3). How is 'HOT' coded numerically?",
    "options": [
      "8-15-20",
      "7-13-17",
      "9-17-23_3",
      "9-17-23"
    ],
    "correct": 3,
    "explanation": "Add the position-in-word to each letter's alphabet value: H(8)+1=9, O(15)+2=17, T(20)+3=23."
  },
  {
    "id": 68,
    "difficulty": "Medium",
    "question": "Each letter's position number is increased by its position in the word (1st letter +1, 2nd +2, 3rd +3). How is 'BIG' coded numerically?",
    "options": [
      "1-7-4",
      "3-11-10_3",
      "3-11-10",
      "2-9-7"
    ],
    "correct": 2,
    "explanation": "Add the position-in-word to each letter's alphabet value: B(2)+1=3, I(9)+2=11, G(7)+3=10."
  },
  {
    "id": 69,
    "difficulty": "Medium",
    "question": "Each letter's position number is increased by its position in the word (1st letter +1, 2nd +2, 3rd +3). How is 'TOP' coded numerically?",
    "options": [
      "20-15-16",
      "21-17-19",
      "21-17-19_3",
      "19-13-13"
    ],
    "correct": 1,
    "explanation": "Add the position-in-word to each letter's alphabet value: T(20)+1=21, O(15)+2=17, P(16)+3=19."
  },
  {
    "id": 70,
    "difficulty": "Medium",
    "question": "Each letter's position number is increased by its position in the word (1st letter +1, 2nd +2, 3rd +3). How is 'WET' coded numerically?",
    "options": [
      "24-7-23",
      "23-5-20",
      "22-3-17",
      "24-7-23_3"
    ],
    "correct": 0,
    "explanation": "Add the position-in-word to each letter's alphabet value: W(23)+1=24, E(5)+2=7, T(20)+3=23."
  },
  {
    "id": 71,
    "difficulty": "Medium",
    "question": "If 'FISH' is coded as 'EHRG', how would 'BIRD' be coded using the same rule?",
    "options": [
      "YRIW",
      "ZGPB",
      "CJSE",
      "AHQC"
    ],
    "correct": 3,
    "explanation": "Comparing 'FISH' and 'EHRG' shows each letter is shifted back by 1 (F→E, I→H...). Applying the same rule: BIRD → AHQC."
  },
  {
    "id": 72,
    "difficulty": "Medium",
    "question": "If 'DUCK' is coded as 'CTBJ', how would 'FROG' be coded using the same rule?",
    "options": [
      "EQNF",
      "UILT",
      "DPME",
      "GSPH"
    ],
    "correct": 0,
    "explanation": "Comparing 'DUCK' and 'CTBJ' shows each letter is shifted back by 1 (F→E, I→H...). Applying the same rule: FROG → EQNF."
  },
  {
    "id": 73,
    "difficulty": "Medium",
    "question": "If 'GOAT' is coded as 'FNZS', how would 'LAMB' be coded using the same rule?",
    "options": [
      "JYKZ",
      "KZLA",
      "MBNC",
      "OZNY"
    ],
    "correct": 1,
    "explanation": "Comparing 'GOAT' and 'FNZS' shows each letter is shifted back by 1 (F→E, I→H...). Applying the same rule: LAMB → KZLA."
  },
  {
    "id": 74,
    "difficulty": "Medium",
    "question": "If 'SWAN' is coded as 'RVZM', how would 'MOTH' be coded using the same rule?",
    "options": [
      "NPUI",
      "NLGS",
      "LNSG",
      "KMRF"
    ],
    "correct": 2,
    "explanation": "Comparing 'SWAN' and 'RVZM' shows each letter is shifted back by 1 (F→E, I→H...). Applying the same rule: MOTH → LNSG."
  },
  {
    "id": 75,
    "difficulty": "Medium",
    "question": "If 'CROW' is coded as 'BQNV', how would 'CRAB' be coded using the same rule?",
    "options": [
      "XIZY",
      "APYZ",
      "BQZA",
      "DSBC"
    ],
    "correct": 2,
    "explanation": "Comparing 'CROW' and 'BQNV' shows each letter is shifted back by 1 (F→E, I→H...). Applying the same rule: CRAB → BQZA."
  },
  {
    "id": 76,
    "difficulty": "Medium",
    "question": "A word is first reversed and then each letter is shifted forward by 2. How is 'PLANT' coded?",
    "options": [
      "RNCPV",
      "VPCNR",
      "VPCNR_3",
      "UOBMQ"
    ],
    "correct": 1,
    "explanation": "Reverse the word first: PLANT → TNALP, then shift each letter forward by 2: → VPCNR."
  },
  {
    "id": 77,
    "difficulty": "Medium",
    "question": "A word is first reversed and then each letter is shifted forward by 2. How is 'RIVER' coded?",
    "options": [
      "TGXKT",
      "TKXGT",
      "SFWJS",
      "TGXKT_3"
    ],
    "correct": 0,
    "explanation": "Reverse the word first: RIVER → REVIR, then shift each letter forward by 2: → TGXKT."
  },
  {
    "id": 78,
    "difficulty": "Medium",
    "question": "A word is first reversed and then each letter is shifted forward by 2. How is 'STONE' coded?",
    "options": [
      "FOPUT",
      "GPQVU_3",
      "UVQPG",
      "GPQVU"
    ],
    "correct": 3,
    "explanation": "Reverse the word first: STONE → ENOTS, then shift each letter forward by 2: → GPQVU."
  },
  {
    "id": 79,
    "difficulty": "Medium",
    "question": "A word is first reversed and then each letter is shifted forward by 2. How is 'CLOUD' coded?",
    "options": [
      "FWQNE",
      "EVPMD",
      "FWQNE_3",
      "ENQWF"
    ],
    "correct": 0,
    "explanation": "Reverse the word first: CLOUD → DUOLC, then shift each letter forward by 2: → FWQNE."
  },
  {
    "id": 80,
    "difficulty": "Medium",
    "question": "A word is first reversed and then each letter is shifted forward by 2. How is 'BRAVE' coded?",
    "options": [
      "DTCXG",
      "GXCTD_3",
      "GXCTD",
      "FWBSC"
    ],
    "correct": 2,
    "explanation": "Reverse the word first: BRAVE → EVARB, then shift each letter forward by 2: → GXCTD."
  },
  {
    "id": 81,
    "difficulty": "Medium",
    "question": "In a code, vowels are written as '@', consonants at even position-value are '#', and consonants at odd position-value are '$'. How is 'CAB' coded?",
    "options": [
      "#@#",
      "$#$",
      "$@#",
      "#@$"
    ],
    "correct": 2,
    "explanation": "Check each letter: vowel→@, consonant with even alphabet value→#, consonant with odd alphabet value→$. So CAB → $@#."
  },
  {
    "id": 82,
    "difficulty": "Medium",
    "question": "In a code, vowels are written as '@', consonants at even position-value are '#', and consonants at odd position-value are '$'. How is 'DEN' coded?",
    "options": [
      "#@#_2",
      "$#$",
      "#@#_3",
      "#@#"
    ],
    "correct": 3,
    "explanation": "Check each letter: vowel→@, consonant with even alphabet value→#, consonant with odd alphabet value→$. So DEN → #@#."
  },
  {
    "id": 83,
    "difficulty": "Medium",
    "question": "In a code, vowels are written as '@', consonants at even position-value are '#', and consonants at odd position-value are '$'. How is 'FIG' coded?",
    "options": [
      "$@#",
      "#@$",
      "#@#",
      "$#$"
    ],
    "correct": 1,
    "explanation": "Check each letter: vowel→@, consonant with even alphabet value→#, consonant with odd alphabet value→$. So FIG → #@$."
  },
  {
    "id": 84,
    "difficulty": "Medium",
    "question": "In a code, vowels are written as '@', consonants at even position-value are '#', and consonants at odd position-value are '$'. How is 'HUT' coded?",
    "options": [
      "#@#",
      "$#$",
      "#@#_2",
      "#@#_3"
    ],
    "correct": 0,
    "explanation": "Check each letter: vowel→@, consonant with even alphabet value→#, consonant with odd alphabet value→$. So HUT → #@#."
  },
  {
    "id": 85,
    "difficulty": "Medium",
    "question": "In a code, vowels are written as '@', consonants at even position-value are '#', and consonants at odd position-value are '$'. How is 'JOY' coded?",
    "options": [
      "#@#",
      "$@#",
      "$#$",
      "#@$"
    ],
    "correct": 3,
    "explanation": "Check each letter: vowel→@, consonant with even alphabet value→#, consonant with odd alphabet value→$. So JOY → #@$."
  },
  {
    "id": 86,
    "difficulty": "Medium",
    "question": "If the digits of a number are rearranged in ascending order to form its code, what is the code for 13254?",
    "options": [
      "12345",
      "54321",
      "13254",
      "45231"
    ],
    "correct": 0,
    "explanation": "Arrange the digits of 13254 in ascending order: 12345."
  },
  {
    "id": 87,
    "difficulty": "Medium",
    "question": "If the digits of a number are rearranged in ascending order to form its code, what is the code for 24365?",
    "options": [
      "56342",
      "24365",
      "23456",
      "65432"
    ],
    "correct": 2,
    "explanation": "Arrange the digits of 24365 in ascending order: 23456."
  },
  {
    "id": 88,
    "difficulty": "Medium",
    "question": "If the digits of a number are rearranged in ascending order to form its code, what is the code for 35476?",
    "options": [
      "76543",
      "67453",
      "34567",
      "35476"
    ],
    "correct": 2,
    "explanation": "Arrange the digits of 35476 in ascending order: 34567."
  },
  {
    "id": 89,
    "difficulty": "Medium",
    "question": "If the digits of a number are rearranged in ascending order to form its code, what is the code for 46587?",
    "options": [
      "46587",
      "78564",
      "87654",
      "45678"
    ],
    "correct": 3,
    "explanation": "Arrange the digits of 46587 in ascending order: 45678."
  },
  {
    "id": 90,
    "difficulty": "Medium",
    "question": "If the digits of a number are rearranged in ascending order to form its code, what is the code for 57698?",
    "options": [
      "57698",
      "56789",
      "98765",
      "89675"
    ],
    "correct": 1,
    "explanation": "Arrange the digits of 57698 in ascending order: 56789."
  },
  {
    "id": 91,
    "difficulty": "Medium",
    "question": "In a fictitious language: 'ki lo mo' means 'red car fast' and 'lo pa' means 'car blue'. What is the code for 'blue'?",
    "options": [
      "pa",
      "ki",
      "mo",
      "lo"
    ],
    "correct": 0,
    "explanation": "The common word between both clues identifies the shared code word; the remaining word in clue 2 gives the code for 'blue': pa."
  },
  {
    "id": 92,
    "difficulty": "Medium",
    "question": "In a fictitious language: 'zu ta re' means 'dog cat run' and 'ta fe' means 'cat jump'. What is the code for 'jump'?",
    "options": [
      "ta",
      "re",
      "zu",
      "fe"
    ],
    "correct": 3,
    "explanation": "The common word between both clues identifies the shared code word; the remaining word in clue 2 gives the code for 'jump': fe."
  },
  {
    "id": 93,
    "difficulty": "Medium",
    "question": "In a fictitious language: 'nu vi to' means 'sun moon star' and 'vi ka' means 'moon bright'. What is the code for 'bright'?",
    "options": [
      "ka",
      "vi",
      "to",
      "nu"
    ],
    "correct": 0,
    "explanation": "The common word between both clues identifies the shared code word; the remaining word in clue 2 gives the code for 'bright': ka."
  },
  {
    "id": 94,
    "difficulty": "Medium",
    "question": "In a fictitious language: 'pi ru so' means 'book pen ink' and 'ru de' means 'pen new'. What is the code for 'new'?",
    "options": [
      "pi",
      "so",
      "de",
      "ru"
    ],
    "correct": 2,
    "explanation": "The common word between both clues identifies the shared code word; the remaining word in clue 2 gives the code for 'new': de."
  },
  {
    "id": 95,
    "difficulty": "Medium",
    "question": "In a fictitious language: 'ho ba ne' means 'tree leaf root' and 'ba li' means 'leaf green'. What is the code for 'green'?",
    "options": [
      "ba",
      "ho",
      "li",
      "ne"
    ],
    "correct": 2,
    "explanation": "The common word between both clues identifies the shared code word; the remaining word in clue 2 gives the code for 'green': li."
  },
  {
    "id": 96,
    "difficulty": "Medium",
    "question": "If 'the cat sat down' is coded as 'mx nx ox px', what is the code for 'sat'?",
    "options": [
      "px",
      "mx",
      "nx",
      "ox"
    ],
    "correct": 3,
    "explanation": "The word 'sat' is in position 3 of the sentence, corresponding to the code word 'ox' in the same position."
  },
  {
    "id": 97,
    "difficulty": "Medium",
    "question": "If 'birds fly very high' is coded as 'qa ra sa ta', what is the code for 'high'?",
    "options": [
      "sa",
      "ta",
      "ra",
      "qa"
    ],
    "correct": 1,
    "explanation": "The word 'high' is in position 4 of the sentence, corresponding to the code word 'ta' in the same position."
  },
  {
    "id": 98,
    "difficulty": "Medium",
    "question": "If 'she reads good books' is coded as 'wd xd yd zd', what is the code for 'reads'?",
    "options": [
      "xd",
      "zd",
      "wd",
      "yd"
    ],
    "correct": 0,
    "explanation": "The word 'reads' is in position 2 of the sentence, corresponding to the code word 'xd' in the same position."
  },
  {
    "id": 99,
    "difficulty": "Medium",
    "question": "If 'we play fun games' is coded as 'ab cb db eb', what is the code for 'games'?",
    "options": [
      "cb",
      "eb",
      "ab",
      "db"
    ],
    "correct": 1,
    "explanation": "The word 'games' is in position 4 of the sentence, corresponding to the code word 'eb' in the same position."
  },
  {
    "id": 100,
    "difficulty": "Medium",
    "question": "If 'they walk to school' is coded as 'fg gh hi ij', what is the code for 'to'?",
    "options": [
      "ij",
      "gh",
      "fg",
      "hi"
    ],
    "correct": 3,
    "explanation": "The word 'to' is in position 3 of the sentence, corresponding to the code word 'hi' in the same position."
  }
];

export const mcqQuestions = [
  {
    "id": 1,
    "difficulty": "Hard",
    "question": "A word's letters are shifted in a repeating +1,+2,+3 cycle (1st letter +1, 2nd +2, 3rd +3, 4th +1, 5th +2...). How is 'STORM' coded?",
    "options": [
      "UVQTO",
      "UWSTP",
      "TVRSO",
      "TUPSN"
    ],
    "correct": 2,
    "explanation": "Apply the cycle +1,+2,+3 repeatedly: S+1=T, T+2=V, O+3=R, R+1=S, M+2=O. So STORM → TVRSO."
  },
  {
    "id": 2,
    "difficulty": "Hard",
    "question": "A word's letters are shifted in a repeating +1,+2,+3 cycle (1st letter +1, 2nd +2, 3rd +3, 4th +1, 5th +2...). How is 'CLOUD' coded?",
    "options": [
      "DMPVE",
      "EOSWG",
      "DNRVF",
      "ENQWF"
    ],
    "correct": 2,
    "explanation": "Apply the cycle +1,+2,+3 repeatedly: C+1=D, L+2=N, O+3=R, U+1=V, D+2=F. So CLOUD → DNRVF."
  },
  {
    "id": 3,
    "difficulty": "Hard",
    "question": "A word's letters are shifted in a repeating +1,+2,+3 cycle (1st letter +1, 2nd +2, 3rd +3, 4th +1, 5th +2...). How is 'BRAVE' coded?",
    "options": [
      "CTDWG",
      "CSBWF",
      "DTCXG",
      "DUEXH"
    ],
    "correct": 0,
    "explanation": "Apply the cycle +1,+2,+3 repeatedly: B+1=C, R+2=T, A+3=D, V+1=W, E+2=G. So BRAVE → CTDWG."
  },
  {
    "id": 4,
    "difficulty": "Hard",
    "question": "A word's letters are shifted in a repeating +1,+2,+3 cycle (1st letter +1, 2nd +2, 3rd +3, 4th +1, 5th +2...). How is 'FIGHT' coded?",
    "options": [
      "GJHIU",
      "HKIJV",
      "HLKJW",
      "GKJIV"
    ],
    "correct": 3,
    "explanation": "Apply the cycle +1,+2,+3 repeatedly: F+1=G, I+2=K, G+3=J, H+1=I, T+2=V. So FIGHT → GKJIV."
  },
  {
    "id": 5,
    "difficulty": "Hard",
    "question": "A word's letters are shifted in a repeating +1,+2,+3 cycle (1st letter +1, 2nd +2, 3rd +3, 4th +1, 5th +2...). How is 'SHINE' coded?",
    "options": [
      "UJKPG",
      "TJLOG",
      "TIJOF",
      "UKMPH"
    ],
    "correct": 1,
    "explanation": "Apply the cycle +1,+2,+3 repeatedly: S+1=T, H+2=J, I+3=L, N+1=O, E+2=G. So SHINE → TJLOG."
  },
  {
    "id": 6,
    "difficulty": "Hard",
    "question": "A word's letters are shifted in a repeating +1,+2,+3 cycle (1st letter +1, 2nd +2, 3rd +3, 4th +1, 5th +2...). How is 'CROWN' coded?",
    "options": [
      "ETQYP",
      "EUSYQ",
      "DSPXO",
      "DTRXP"
    ],
    "correct": 3,
    "explanation": "Apply the cycle +1,+2,+3 repeatedly: C+1=D, R+2=T, O+3=R, W+1=X, N+2=P. So CROWN → DTRXP."
  },
  {
    "id": 7,
    "difficulty": "Hard",
    "question": "A word's letters are shifted in a repeating +1,+2,+3 cycle (1st letter +1, 2nd +2, 3rd +3, 4th +1, 5th +2...). How is 'PLANE' coded?",
    "options": [
      "ROEPH",
      "QMBOF",
      "QNDOG",
      "RNCPG"
    ],
    "correct": 2,
    "explanation": "Apply the cycle +1,+2,+3 repeatedly: P+1=Q, L+2=N, A+3=D, N+1=O, E+2=G. So PLANE → QNDOG."
  },
  {
    "id": 8,
    "difficulty": "Hard",
    "question": "A word's letters are shifted in a repeating +1,+2,+3 cycle (1st letter +1, 2nd +2, 3rd +3, 4th +1, 5th +2...). How is 'TRUCK' coded?",
    "options": [
      "UTXDM",
      "VUYEN",
      "VTWEM",
      "USVDL"
    ],
    "correct": 0,
    "explanation": "Apply the cycle +1,+2,+3 repeatedly: T+1=U, R+2=T, U+3=X, C+1=D, K+2=M. So TRUCK → UTXDM."
  },
  {
    "id": 9,
    "difficulty": "Hard",
    "question": "A word's letters are shifted in a repeating +1,+2,+3 cycle (1st letter +1, 2nd +2, 3rd +3, 4th +1, 5th +2...). How is 'FROST' coded?",
    "options": [
      "HUSUW",
      "GTRTV",
      "GSPTU",
      "HTQUV"
    ],
    "correct": 1,
    "explanation": "Apply the cycle +1,+2,+3 repeatedly: F+1=G, R+2=T, O+3=R, S+1=T, T+2=V. So FROST → GTRTV."
  },
  {
    "id": 10,
    "difficulty": "Hard",
    "question": "A word's letters are shifted in a repeating +1,+2,+3 cycle (1st letter +1, 2nd +2, 3rd +3, 4th +1, 5th +2...). How is 'GRAPE' coded?",
    "options": [
      "ITCRG",
      "HTDQG",
      "IUERH",
      "HSBQF"
    ],
    "correct": 1,
    "explanation": "Apply the cycle +1,+2,+3 repeatedly: G+1=H, R+2=T, A+3=D, P+1=Q, E+2=G. So GRAPE → HTDQG."
  },
  {
    "id": 11,
    "difficulty": "Hard",
    "question": "In a word, every vowel is shifted forward by its position number in the word, while every consonant is shifted backward by 1. How is 'MOUNTAIN' coded?",
    "options": [
      "MQXNTGPN",
      "LNTMSZHM",
      "NNTRYZHV",
      "LQXMSGPM"
    ],
    "correct": 3,
    "explanation": "Vowels shift forward by their position number, consonants shift back by 1: MOUNTAIN → LQXMSGPM."
  },
  {
    "id": 12,
    "difficulty": "Hard",
    "question": "In a word, every vowel is shifted forward by its position number in the word, while every consonant is shifted backward by 1. How is 'ELEPHANT' coded?",
    "options": [
      "DNDTMZUB",
      "DKDOGZMS",
      "FKHOGGMS",
      "FLHPHGNT"
    ],
    "correct": 2,
    "explanation": "Vowels shift forward by their position number, consonants shift back by 1: ELEPHANT → FKHOGGMS."
  },
  {
    "id": 13,
    "difficulty": "Hard",
    "question": "In a word, every vowel is shifted forward by its position number in the word, while every consonant is shifted backward by 1. How is 'UMBRELLA' coded?",
    "options": [
      "VMBRJLLI",
      "TOEVDRSZ",
      "TLAQDKKZ",
      "VLAQJKKI"
    ],
    "correct": 3,
    "explanation": "Vowels shift forward by their position number, consonants shift back by 1: UMBRELLA → VLAQJKKI."
  },
  {
    "id": 14,
    "difficulty": "Hard",
    "question": "In a word, every vowel is shifted forward by its position number in the word, while every consonant is shifted backward by 1. How is 'ORCHESTRA' coded?",
    "options": [
      "NTFLDYAZZ",
      "PQBGJRSQJ",
      "NQBGDRSQZ",
      "PRCHJSTRJ"
    ],
    "correct": 1,
    "explanation": "Vowels shift forward by their position number, consonants shift back by 1: ORCHESTRA → PQBGJRSQJ."
  },
  {
    "id": 15,
    "difficulty": "Hard",
    "question": "In a word, every vowel is shifted forward by its position number in the word, while every consonant is shifted backward by 1. How is 'AVIATION' coded?",
    "options": [
      "BULESOVM",
      "ZUHZSHNM",
      "BVLETOVN",
      "ZXHZYHNV"
    ],
    "correct": 0,
    "explanation": "Vowels shift forward by their position number, consonants shift back by 1: AVIATION → BULESOVM."
  },
  {
    "id": 16,
    "difficulty": "Hard",
    "question": "In a word, every vowel is shifted forward by its position number in the word, while every consonant is shifted backward by 1. How is 'EDUCATION' coded?",
    "options": [
      "FDXCFTPWN",
      "DFTGZZHNW",
      "FCXBFSPWM",
      "DCTBZSHNM"
    ],
    "correct": 2,
    "explanation": "Vowels shift forward by their position number, consonants shift back by 1: EDUCATION → FCXBFSPWM."
  },
  {
    "id": 17,
    "difficulty": "Hard",
    "question": "In a word, every vowel is shifted forward by its position number in the word, while every consonant is shifted backward by 1. How is 'ORIGINAL' coded?",
    "options": [
      "NQHFHMZK",
      "PRLGNNHL",
      "PQLFNMHK",
      "NTHKHTZT"
    ],
    "correct": 2,
    "explanation": "Vowels shift forward by their position number, consonants shift back by 1: ORIGINAL → PQLFNMHK."
  },
  {
    "id": 18,
    "difficulty": "Hard",
    "question": "In a word, every vowel is shifted forward by its position number in the word, while every consonant is shifted backward by 1. How is 'UNIVERSE' coded?",
    "options": [
      "VNLVJRSM",
      "VMLUJQRM",
      "TPHZDXZD",
      "TMHUDQRD"
    ],
    "correct": 1,
    "explanation": "Vowels shift forward by their position number, consonants shift back by 1: UNIVERSE → VMLUJQRM."
  },
  {
    "id": 19,
    "difficulty": "Hard",
    "question": "In a word, every vowel is shifted forward by its position number in the word, while every consonant is shifted backward by 1. How is 'IMAGINE' coded?",
    "options": [
      "JLDFNML",
      "HOZKHTD",
      "HLZFHMD",
      "JMDGNNL"
    ],
    "correct": 0,
    "explanation": "Vowels shift forward by their position number, consonants shift back by 1: IMAGINE → JLDFNML."
  },
  {
    "id": 20,
    "difficulty": "Hard",
    "question": "In a word, every vowel is shifted forward by its position number in the word, while every consonant is shifted backward by 1. How is 'OBSTACLE' coded?",
    "options": [
      "NDVXZISD",
      "NARSZBKD",
      "PBSTFCLM",
      "PARSFBKM"
    ],
    "correct": 3,
    "explanation": "Vowels shift forward by their position number, consonants shift back by 1: OBSTACLE → PARSFBKM."
  },
  {
    "id": 21,
    "difficulty": "Hard",
    "question": "If 'ram is a good boy' is coded as 'ki lo mo na pa', what is the code for 'boy'?",
    "options": [
      "ki",
      "pa",
      "mo",
      "lo"
    ],
    "correct": 1,
    "explanation": "'boy' is the 5th word in the sentence, so its code is the 5th code word: 'pa'."
  },
  {
    "id": 22,
    "difficulty": "Hard",
    "question": "If 'she is very kind girl' is coded as 'zx yx xx wx vx', what is the code for 'kind'?",
    "options": [
      "zx",
      "yx",
      "xx",
      "wx"
    ],
    "correct": 3,
    "explanation": "'kind' is the 4th word in the sentence, so its code is the 4th code word: 'wx'."
  },
  {
    "id": 23,
    "difficulty": "Hard",
    "question": "If 'they are all honest workers' is coded as 'de re se te ue', what is the code for 'honest'?",
    "options": [
      "te",
      "re",
      "se",
      "de"
    ],
    "correct": 0,
    "explanation": "'honest' is the 4th word in the sentence, so its code is the 4th code word: 'te'."
  },
  {
    "id": 24,
    "difficulty": "Hard",
    "question": "If 'we all love our country' is coded as 'fa ga ha ia ja', what is the code for 'country'?",
    "options": [
      "ja",
      "ga",
      "fa",
      "ha"
    ],
    "correct": 0,
    "explanation": "'country' is the 5th word in the sentence, so its code is the 5th code word: 'ja'."
  },
  {
    "id": 25,
    "difficulty": "Hard",
    "question": "If 'birds and bees make honey' is coded as 'op pq qr rs st', what is the code for 'make'?",
    "options": [
      "qr",
      "rs",
      "pq",
      "op"
    ],
    "correct": 1,
    "explanation": "'make' is the 4th word in the sentence, so its code is the 4th code word: 'rs'."
  },
  {
    "id": 26,
    "difficulty": "Hard",
    "question": "If 'roses are very fresh flowers' is coded as 'lm no pq rs tu', what is the code for 'fresh'?",
    "options": [
      "lm",
      "rs",
      "no",
      "pq"
    ],
    "correct": 1,
    "explanation": "'fresh' is the 4th word in the sentence, so its code is the 4th code word: 'rs'."
  },
  {
    "id": 27,
    "difficulty": "Hard",
    "question": "If 'the sky looks very clear' is coded as 'ab bc cd de ef', what is the code for 'clear'?",
    "options": [
      "bc",
      "cd",
      "ef",
      "ab"
    ],
    "correct": 2,
    "explanation": "'clear' is the 5th word in the sentence, so its code is the 5th code word: 'ef'."
  },
  {
    "id": 28,
    "difficulty": "Hard",
    "question": "If 'my friend likes red apples' is coded as 'gh hi ij jk kl', what is the code for 'red'?",
    "options": [
      "jk",
      "ij",
      "gh",
      "hi"
    ],
    "correct": 0,
    "explanation": "'red' is the 4th word in the sentence, so its code is the 4th code word: 'jk'."
  },
  {
    "id": 29,
    "difficulty": "Hard",
    "question": "If 'children play in the park' is coded as 'mn no op pq qr', what is the code for 'in'?",
    "options": [
      "no",
      "pq",
      "mn",
      "op"
    ],
    "correct": 3,
    "explanation": "'in' is the 3rd word in the sentence, so its code is the 3rd code word: 'op'."
  },
  {
    "id": 30,
    "difficulty": "Hard",
    "question": "If 'rivers flow into the sea' is coded as 'st tu uv vw wx', what is the code for 'into'?",
    "options": [
      "st",
      "uv",
      "vw",
      "tu"
    ],
    "correct": 1,
    "explanation": "'into' is the 3rd word in the sentence, so its code is the 3rd code word: 'uv'."
  },
  {
    "id": 31,
    "difficulty": "Hard",
    "question": "Letters A-Y fill a 5x5 grid row-wise (rows and columns numbered 0-4). Each letter's code is 'row-column'. How is 'PLUME' coded?",
    "options": [
      "4-0,3-1,5-0,3-2,1-4",
      "0-4,2-2,4-0,2-1,3-0",
      "0-3,1-2,0-4,2-2,4-0",
      "3-0,2-1,4-0,2-2,0-4"
    ],
    "correct": 3,
    "explanation": "Locate each letter's row and column in the 5x5 grid (0-indexed): PLUME → 3-0,2-1,4-0,2-2,0-4."
  },
  {
    "id": 32,
    "difficulty": "Hard",
    "question": "Letters A-Y fill a 5x5 grid row-wise (rows and columns numbered 0-4). Each letter's code is 'row-column'. How is 'SHORE' coded?",
    "options": [
      "3-3,2-1,4-2,2-3,4-0",
      "4-3,2-2,3-4,4-2,1-4",
      "3-3,1-2,2-4,3-2,0-4",
      "0-4,3-2,2-4,1-2,3-3"
    ],
    "correct": 2,
    "explanation": "Locate each letter's row and column in the 5x5 grid (0-indexed): SHORE → 3-3,1-2,2-4,3-2,0-4."
  },
  {
    "id": 33,
    "difficulty": "Hard",
    "question": "Letters A-Y fill a 5x5 grid row-wise (rows and columns numbered 0-4). Each letter's code is 'row-column'. How is 'TRICK' coded?",
    "options": [
      "2-0,0-2,1-3,3-2,3-4",
      "4-3,2-3,3-1,2-0,0-2",
      "3-4,3-2,1-3,0-2,2-0",
      "4-4,4-2,2-3,1-2,3-0"
    ],
    "correct": 2,
    "explanation": "Locate each letter's row and column in the 5x5 grid (0-indexed): TRICK → 3-4,3-2,1-3,0-2,2-0."
  },
  {
    "id": 34,
    "difficulty": "Hard",
    "question": "Letters A-Y fill a 5x5 grid row-wise (rows and columns numbered 0-4). Each letter's code is 'row-column'. How is 'GRASP' coded?",
    "options": [
      "1-1,2-3,0-0,3-3,0-3",
      "1-1,3-2,0-0,3-3,3-0",
      "2-1,4-2,1-0,4-3,4-0",
      "3-0,3-3,0-0,3-2,1-1"
    ],
    "correct": 1,
    "explanation": "Locate each letter's row and column in the 5x5 grid (0-indexed): GRASP → 1-1,3-2,0-0,3-3,3-0."
  },
  {
    "id": 35,
    "difficulty": "Hard",
    "question": "Letters A-Y fill a 5x5 grid row-wise (rows and columns numbered 0-4). Each letter's code is 'row-column'. How is 'CHASE' coded?",
    "options": [
      "0-2,1-2,0-0,3-3,0-4",
      "0-4,3-3,0-0,1-2,0-2",
      "2-0,2-1,0-0,3-3,4-0",
      "1-2,2-2,1-0,4-3,1-4"
    ],
    "correct": 0,
    "explanation": "Locate each letter's row and column in the 5x5 grid (0-indexed): CHASE → 0-2,1-2,0-0,3-3,0-4."
  },
  {
    "id": 36,
    "difficulty": "Hard",
    "question": "Letters A-Y fill a 5x5 grid row-wise (rows and columns numbered 0-4). Each letter's code is 'row-column'. How is 'BLOOM' coded?",
    "options": [
      "1-1,3-1,3-4,3-4,3-2",
      "2-2,2-4,2-4,2-1,0-1",
      "1-0,1-2,4-2,4-2,2-2",
      "0-1,2-1,2-4,2-4,2-2"
    ],
    "correct": 3,
    "explanation": "Locate each letter's row and column in the 5x5 grid (0-indexed): BLOOM → 0-1,2-1,2-4,2-4,2-2."
  },
  {
    "id": 37,
    "difficulty": "Hard",
    "question": "Letters A-Y fill a 5x5 grid row-wise (rows and columns numbered 0-4). Each letter's code is 'row-column'. How is 'SPARK' coded?",
    "options": [
      "2-0,3-2,0-0,3-0,3-3",
      "4-3,4-0,1-0,4-2,3-0",
      "3-3,3-0,0-0,3-2,2-0",
      "3-3,0-3,0-0,2-3,0-2"
    ],
    "correct": 2,
    "explanation": "Locate each letter's row and column in the 5x5 grid (0-indexed): SPARK → 3-3,3-0,0-0,3-2,2-0."
  },
  {
    "id": 38,
    "difficulty": "Hard",
    "question": "Letters A-Y fill a 5x5 grid row-wise (rows and columns numbered 0-4). Each letter's code is 'row-column'. How is 'TWIST' coded?",
    "options": [
      "3-4,3-3,1-3,4-2,3-4",
      "4-3,2-4,3-1,3-3,4-3",
      "4-4,5-2,2-3,4-3,4-4",
      "3-4,4-2,1-3,3-3,3-4"
    ],
    "correct": 3,
    "explanation": "Locate each letter's row and column in the 5x5 grid (0-indexed): TWIST → 3-4,4-2,1-3,3-3,3-4."
  },
  {
    "id": 39,
    "difficulty": "Hard",
    "question": "Letters A-Y fill a 5x5 grid row-wise (rows and columns numbered 0-4). Each letter's code is 'row-column'. How is 'GLOBE' coded?",
    "options": [
      "1-1,2-1,2-4,0-1,0-4",
      "2-1,3-1,3-4,1-1,1-4",
      "0-4,0-1,2-4,2-1,1-1",
      "1-1,1-2,4-2,1-0,4-0"
    ],
    "correct": 0,
    "explanation": "Locate each letter's row and column in the 5x5 grid (0-indexed): GLOBE → 1-1,2-1,2-4,0-1,0-4."
  },
  {
    "id": 40,
    "difficulty": "Hard",
    "question": "Letters A-Y fill a 5x5 grid row-wise (rows and columns numbered 0-4). Each letter's code is 'row-column'. How is 'FROWN' coded?",
    "options": [
      "1-0,3-2,2-4,4-2,2-3",
      "2-3,4-2,2-4,3-2,1-0",
      "0-1,2-3,4-2,2-4,3-2",
      "2-0,4-2,3-4,5-2,3-3"
    ],
    "correct": 0,
    "explanation": "Locate each letter's row and column in the 5x5 grid (0-indexed): FROWN → 1-0,3-2,2-4,4-2,2-3."
  },
  {
    "id": 41,
    "difficulty": "Hard",
    "question": "A word is reversed, then each letter is shifted forward by 1, then the first and last letters of the result are swapped. How is 'MARBLE' coded?",
    "options": [
      "NBSCMF",
      "NMCSBF",
      "ELBRAM",
      "FMCSBN"
    ],
    "correct": 1,
    "explanation": "Step 1 reverse: MARBLE→ELBRAM. Step 2 shift +1: ELBRAM→FMCSBN. Step 3 swap first & last letters: FMCSBN→NMCSBF."
  },
  {
    "id": 42,
    "difficulty": "Hard",
    "question": "A word is reversed, then each letter is shifted forward by 1, then the first and last letters of the result are swapped. How is 'WINDOW' coded?",
    "options": [
      "WODNIW",
      "XJOEPX",
      "XPEOJX",
      "XPEOJX_3"
    ],
    "correct": 2,
    "explanation": "Step 1 reverse: WINDOW→WODNIW. Step 2 shift +1: WODNIW→XPEOJX. Step 3 swap first & last letters: XPEOJX→XPEOJX."
  },
  {
    "id": 43,
    "difficulty": "Hard",
    "question": "A word is reversed, then each letter is shifted forward by 1, then the first and last letters of the result are swapped. How is 'CASTLE' coded?",
    "options": [
      "ELTSAC",
      "DBTUMF",
      "DMUTBF",
      "FMUTBD"
    ],
    "correct": 2,
    "explanation": "Step 1 reverse: CASTLE→ELTSAC. Step 2 shift +1: ELTSAC→FMUTBD. Step 3 swap first & last letters: FMUTBD→DMUTBF."
  },
  {
    "id": 44,
    "difficulty": "Hard",
    "question": "A word is reversed, then each letter is shifted forward by 1, then the first and last letters of the result are swapped. How is 'BRIDGE' coded?",
    "options": [
      "CHEJSF",
      "CSJEHF",
      "FHEJSC",
      "EGDIRB"
    ],
    "correct": 0,
    "explanation": "Step 1 reverse: BRIDGE→EGDIRB. Step 2 shift +1: EGDIRB→FHEJSC. Step 3 swap first & last letters: FHEJSC→CHEJSF."
  },
  {
    "id": 45,
    "difficulty": "Hard",
    "question": "A word is reversed, then each letter is shifted forward by 1, then the first and last letters of the result are swapped. How is 'SILVER' coded?",
    "options": [
      "REVLIS",
      "TJMWFS",
      "SFWMJT",
      "TFWMJS"
    ],
    "correct": 3,
    "explanation": "Step 1 reverse: SILVER→REVLIS. Step 2 shift +1: REVLIS→SFWMJT. Step 3 swap first & last letters: SFWMJT→TFWMJS."
  },
  {
    "id": 46,
    "difficulty": "Hard",
    "question": "A word is reversed, then each letter is shifted forward by 1, then the first and last letters of the result are swapped. How is 'FOREST' coded?",
    "options": [
      "UTFSPG",
      "GTFSPU",
      "GPSFTU",
      "TSEROF"
    ],
    "correct": 1,
    "explanation": "Step 1 reverse: FOREST→TSEROF. Step 2 shift +1: TSEROF→UTFSPG. Step 3 swap first & last letters: UTFSPG→GTFSPU."
  },
  {
    "id": 47,
    "difficulty": "Hard",
    "question": "A word is reversed, then each letter is shifted forward by 1, then the first and last letters of the result are swapped. How is 'HARBOR' coded?",
    "options": [
      "ROBRAH",
      "SPCSBI",
      "IBSCPS",
      "IPCSBS"
    ],
    "correct": 3,
    "explanation": "Step 1 reverse: HARBOR→ROBRAH. Step 2 shift +1: ROBRAH→SPCSBI. Step 3 swap first & last letters: SPCSBI→IPCSBS."
  },
  {
    "id": 48,
    "difficulty": "Hard",
    "question": "A word is reversed, then each letter is shifted forward by 1, then the first and last letters of the result are swapped. How is 'TUNNEL' coded?",
    "options": [
      "LENNUT",
      "UVOOFM",
      "UFOOVM",
      "MFOOVU"
    ],
    "correct": 2,
    "explanation": "Step 1 reverse: TUNNEL→LENNUT. Step 2 shift +1: LENNUT→MFOOVU. Step 3 swap first & last letters: MFOOVU→UFOOVM."
  },
  {
    "id": 49,
    "difficulty": "Hard",
    "question": "A word is reversed, then each letter is shifted forward by 1, then the first and last letters of the result are swapped. How is 'VOYAGE' coded?",
    "options": [
      "EGAYOV",
      "WHBZPF",
      "FHBZPW",
      "WPZBHF"
    ],
    "correct": 1,
    "explanation": "Step 1 reverse: VOYAGE→EGAYOV. Step 2 shift +1: EGAYOV→FHBZPW. Step 3 swap first & last letters: FHBZPW→WHBZPF."
  },
  {
    "id": 50,
    "difficulty": "Hard",
    "question": "A word is reversed, then each letter is shifted forward by 1, then the first and last letters of the result are swapped. How is 'ISLAND' coded?",
    "options": [
      "DNALSI",
      "JOBMTE",
      "JTMBOE",
      "EOBMTJ"
    ],
    "correct": 1,
    "explanation": "Step 1 reverse: ISLAND→DNALSI. Step 2 shift +1: DNALSI→EOBMTJ. Step 3 swap first & last letters: EOBMTJ→JOBMTE."
  },
  {
    "id": 51,
    "difficulty": "Very Hard",
    "question": "Study the two coded statements and find the code for 'hot':\n1) 'sun is very hot today' = 'mo ta ra fe ko'\n2) 'moon is cool at night' = 'lu ta so vu du'",
    "options": [
      "fe",
      "vu",
      "ta",
      "so"
    ],
    "correct": 0,
    "explanation": "'hot' appears in clue 1 at position 4, so its code is 'fe'."
  },
  {
    "id": 52,
    "difficulty": "Very Hard",
    "question": "Study the two coded statements and find the code for 'chase':\n1) 'cats love to chase mice' = 'ab cd ef gh ij'\n2) 'dogs love to chase cats' = 'mn cd ef gh ab'",
    "options": [
      "ij",
      "cd",
      "mn",
      "gh"
    ],
    "correct": 3,
    "explanation": "'chase' appears in clue 1 at position 4, so its code is 'gh'."
  },
  {
    "id": 53,
    "difficulty": "Very Hard",
    "question": "Study the two coded statements and find the code for 'falls':\n1) 'rain falls very fast here' = 'op qr st uv wx'\n2) 'snow falls very slow there' = 'yz qr st ab cd'",
    "options": [
      "wx",
      "op",
      "qr",
      "yz"
    ],
    "correct": 2,
    "explanation": "'falls' appears in clue 1 at position 2, so its code is 'qr'."
  },
  {
    "id": 54,
    "difficulty": "Very Hard",
    "question": "Study the two coded statements and find the code for 'songs':\n1) 'birds sing sweet songs daily' = 'aa bb cc dd ee'\n2) 'children sing loud songs often' = 'ff bb gg dd hh'",
    "options": [
      "ee",
      "gg",
      "bb",
      "dd"
    ],
    "correct": 3,
    "explanation": "'songs' appears in clue 1 at position 4, so its code is 'dd'."
  },
  {
    "id": 55,
    "difficulty": "Very Hard",
    "question": "Study the two coded statements and find the code for 'reads':\n1) 'he reads a good book slowly' = 'pp qq rr ss tt'\n2) 'she reads a nice book quickly' = 'uu qq rr vv tt'",
    "options": [
      "qq",
      "qq_3",
      "rr",
      "pp"
    ],
    "correct": 0,
    "explanation": "'reads' appears in clue 1 at position 2, so its code is 'qq'."
  },
  {
    "id": 56,
    "difficulty": "Very Hard",
    "question": "Study the two coded statements and find the code for 'grow':\n1) 'trees grow very tall near river' = 'ka la ma na oa'\n2) 'flowers grow very small near garden' = 'pa la ma qa oa'",
    "options": [
      "la",
      "pa",
      "na",
      "oa"
    ],
    "correct": 0,
    "explanation": "'grow' appears in clue 1 at position 2, so its code is 'la'."
  },
  {
    "id": 57,
    "difficulty": "Very Hard",
    "question": "Study the two coded statements and find the code for 'shine':\n1) 'stars shine bright in dark sky' = 'ta ua va wa xa'\n2) 'lamps shine dim in bright rooms' = 'ya ua za wa va'",
    "options": [
      "ua_3",
      "za",
      "ua",
      "wa"
    ],
    "correct": 2,
    "explanation": "'shine' appears in clue 1 at position 2, so its code is 'ua'."
  },
  {
    "id": 58,
    "difficulty": "Very Hard",
    "question": "Study the two coded statements and find the code for 'loud':\n1) 'waves crash loud on rocky shore' = 'dd ee ff gg hh'\n2) 'winds blow loud through tall trees' = 'ii jj ff kk ll'",
    "options": [
      "dd",
      "ll",
      "ff",
      "hh"
    ],
    "correct": 2,
    "explanation": "'loud' appears in clue 1 at position 3, so its code is 'ff'."
  },
  {
    "id": 59,
    "difficulty": "Very Hard",
    "question": "Study the two coded statements and find the code for 'learn':\n1) 'children learn fast at good schools' = 'oo pp qq rr ss'\n2) 'adults learn slow at old colleges' = 'tt pp uu rr vv'",
    "options": [
      "pp",
      "oo",
      "uu",
      "rr"
    ],
    "correct": 0,
    "explanation": "'learn' appears in clue 1 at position 2, so its code is 'pp'."
  },
  {
    "id": 60,
    "difficulty": "Very Hard",
    "question": "Study the two coded statements and find the code for 'blue':\n1) 'fish swim deep in blue ocean' = 'ww xx yy zz ab'\n2) 'boats float high on blue water' = 'cd ef gh ij zz'",
    "options": [
      "ab",
      "cd",
      "gh",
      "ij"
    ],
    "correct": 0,
    "explanation": "'blue' appears in clue 1 at position 5, so its code is 'ab'."
  },
  {
    "id": 61,
    "difficulty": "Very Hard",
    "question": "A word undergoes three operations in order: (1) shift every letter forward by 2, (2) reverse the resulting word, (3) shift letters at odd positions (1st,3rd..) forward by 1 and letters at even positions backward by 1. How is 'THUNDER' coded?",
    "options": [
      "VJWPFGT",
      "UHGQXKW",
      "TGFPWJV",
      "UFGOXIW"
    ],
    "correct": 3,
    "explanation": "Step1 (+2): THUNDER→VJWPFGT. Step2 (reverse): →TGFPWJV. Step3 (alt ±1): →UFGOXIW."
  },
  {
    "id": 62,
    "difficulty": "Very Hard",
    "question": "A word undergoes three operations in order: (1) shift every letter forward by 2, (2) reverse the resulting word, (3) shift letters at odd positions (1st,3rd..) forward by 1 and letters at even positions backward by 1. How is 'CRYSTAL' coded?",
    "options": [
      "ETAUVCN",
      "OBWTBSF",
      "ODWVBUF",
      "NCVUATE"
    ],
    "correct": 1,
    "explanation": "Step1 (+2): CRYSTAL→ETAUVCN. Step2 (reverse): →NCVUATE. Step3 (alt ±1): →OBWTBSF."
  },
  {
    "id": 63,
    "difficulty": "Very Hard",
    "question": "A word undergoes three operations in order: (1) shift every letter forward by 2, (2) reverse the resulting word, (3) shift letters at odd positions (1st,3rd..) forward by 1 and letters at even positions backward by 1. How is 'JOURNEY' coded?",
    "options": [
      "AGPTWQL",
      "LQWTPGA",
      "BHQUXRM",
      "BFQSXPM"
    ],
    "correct": 3,
    "explanation": "Step1 (+2): JOURNEY→LQWTPGA. Step2 (reverse): →AGPTWQL. Step3 (alt ±1): →BFQSXPM."
  },
  {
    "id": 64,
    "difficulty": "Very Hard",
    "question": "A word undergoes three operations in order: (1) shift every letter forward by 2, (2) reverse the resulting word, (3) shift letters at odd positions (1st,3rd..) forward by 1 and letters at even positions backward by 1. How is 'FANTASY' coded?",
    "options": [
      "BTDUQBI",
      "AUCVPCH",
      "BVDWQDI",
      "HCPVCUA"
    ],
    "correct": 0,
    "explanation": "Step1 (+2): FANTASY→HCPVCUA. Step2 (reverse): →AUCVPCH. Step3 (alt ±1): →BTDUQBI."
  },
  {
    "id": 65,
    "difficulty": "Very Hard",
    "question": "A word undergoes three operations in order: (1) shift every letter forward by 2, (2) reverse the resulting word, (3) shift letters at odd positions (1st,3rd..) forward by 1 and letters at even positions backward by 1. How is 'SPECTRUM' coded?",
    "options": [
      "OWTVEGRU",
      "PVUUFFST",
      "URGEVTWO",
      "PXUWFHSV"
    ],
    "correct": 1,
    "explanation": "Step1 (+2): SPECTRUM→URGEVTWO. Step2 (reverse): →OWTVEGRU. Step3 (alt ±1): →PVUUFFST."
  },
  {
    "id": 66,
    "difficulty": "Very Hard",
    "question": "A word undergoes three operations in order: (1) shift every letter forward by 2, (2) reverse the resulting word, (3) shift letters at odd positions (1st,3rd..) forward by 1 and letters at even positions backward by 1. How is 'PARADIGM' coded?",
    "options": [
      "PJLGDUDS",
      "PHLEDSDQ",
      "OIKFCTCR",
      "RCTCFKIO"
    ],
    "correct": 1,
    "explanation": "Step1 (+2): PARADIGM→RCTCFKIO. Step2 (reverse): →OIKFCTCR. Step3 (alt ±1): →PHLEDSDQ."
  },
  {
    "id": 67,
    "difficulty": "Very Hard",
    "question": "A word undergoes three operations in order: (1) shift every letter forward by 2, (2) reverse the resulting word, (3) shift letters at odd positions (1st,3rd..) forward by 1 and letters at even positions backward by 1. How is 'LATITUDE' coded?",
    "options": [
      "HEXULUDM",
      "NCVKVWFG",
      "GFWVKVCN",
      "HGXWLWDO"
    ],
    "correct": 0,
    "explanation": "Step1 (+2): LATITUDE→NCVKVWFG. Step2 (reverse): →GFWVKVCN. Step3 (alt ±1): →HEXULUDM."
  },
  {
    "id": 68,
    "difficulty": "Very Hard",
    "question": "A word undergoes three operations in order: (1) shift every letter forward by 2, (2) reverse the resulting word, (3) shift letters at odd positions (1st,3rd..) forward by 1 and letters at even positions backward by 1. How is 'MERIDIAN' coded?",
    "options": [
      "PCKFKTGO",
      "OGTKFKCP",
      "QDLGLUHP",
      "QBLELSHN"
    ],
    "correct": 3,
    "explanation": "Step1 (+2): MERIDIAN→OGTKFKCP. Step2 (reverse): →PCKFKTGO. Step3 (alt ±1): →QBLELSHN."
  },
  {
    "id": 69,
    "difficulty": "Very Hard",
    "question": "A word undergoes three operations in order: (1) shift every letter forward by 2, (2) reverse the resulting word, (3) shift letters at odd positions (1st,3rd..) forward by 1 and letters at even positions backward by 1. How is 'CATALYST' coded?",
    "options": [
      "WVBODWDF",
      "WTBMDUDD",
      "ECVCNAUV",
      "VUANCVCE"
    ],
    "correct": 1,
    "explanation": "Step1 (+2): CATALYST→ECVCNAUV. Step2 (reverse): →VUANCVCE. Step3 (alt ±1): →WTBMDUDD."
  },
  {
    "id": 70,
    "difficulty": "Very Hard",
    "question": "A word undergoes three operations in order: (1) shift every letter forward by 2, (2) reverse the resulting word, (3) shift letters at odd positions (1st,3rd..) forward by 1 and letters at even positions backward by 1. How is 'PENGUIN' coded?",
    "options": [
      "PKWIPGR",
      "QLXJQHS",
      "RGPIWKP",
      "QJXHQFS"
    ],
    "correct": 3,
    "explanation": "Step1 (+2): PENGUIN→RGPIWKP. Step2 (reverse): →PKWIPGR. Step3 (alt ±1): →QJXHQFS."
  },
  {
    "id": 71,
    "difficulty": "Very Hard",
    "question": "In a code, P@Q means P>Q, P#Q means P<Q, P$Q means P=Q. If 'A@B, B#C, C$D', what is the relationship between A and D?",
    "options": [
      "A>D",
      "A<D",
      "A=D",
      "Cannot be determined"
    ],
    "correct": 3,
    "explanation": "A>B, B<C, C=D. Since B<C=D, there is no fixed relation between A and D, so it cannot be determined."
  },
  {
    "id": 72,
    "difficulty": "Very Hard",
    "question": "In a code, P@Q means P>Q, P#Q means P<Q, P$Q means P=Q. If 'X@Y, Y@Z', what is the relationship between X and Z?",
    "options": [
      "X>Z",
      "X<Z",
      "X=Z",
      "Cannot be determined"
    ],
    "correct": 0,
    "explanation": "X>Y and Y>Z, so by transitivity X>Z."
  },
  {
    "id": 73,
    "difficulty": "Very Hard",
    "question": "In a code, P@Q means P>Q, P#Q means P<Q, P$Q means P=Q. If 'M#N, N$O', what is the relationship between M and O?",
    "options": [
      "M>O",
      "M<O",
      "M=O",
      "Cannot be determined"
    ],
    "correct": 1,
    "explanation": "M<N and N=O, so M<O."
  },
  {
    "id": 74,
    "difficulty": "Very Hard",
    "question": "In a code, P@Q means P>Q, P#Q means P<Q, P$Q means P=Q. If 'P$Q, Q@R, R#S', what is the relationship between P and S?",
    "options": [
      "P>S",
      "P<S",
      "Cannot be determined",
      "P=S"
    ],
    "correct": 2,
    "explanation": "P=Q, Q>R, R<S. Q>R and R<S does not fix Q vs S, so P vs S cannot be determined."
  },
  {
    "id": 75,
    "difficulty": "Very Hard",
    "question": "In a code, P@Q means P>Q, P#Q means P<Q, P$Q means P=Q. If 'A@B, B@C, C@D', what is the relationship between A and D?",
    "options": [
      "A>D",
      "A<D",
      "A=D",
      "Cannot be determined"
    ],
    "correct": 0,
    "explanation": "A>B>C>D, so by transitivity A>D."
  },
  {
    "id": 76,
    "difficulty": "Very Hard",
    "question": "In a code, P@Q means P>Q, P#Q means P<Q, P$Q means P=Q. If 'K#L, L#M, M#N', what is the relationship between K and N?",
    "options": [
      "K>N",
      "K<N",
      "K=N",
      "Cannot be determined"
    ],
    "correct": 1,
    "explanation": "K<L<M<N, so K<N."
  },
  {
    "id": 77,
    "difficulty": "Very Hard",
    "question": "In a code, P@Q means P>Q, P#Q means P<Q, P$Q means P=Q. If 'D$E, E#F, F$G', what is the relationship between D and G?",
    "options": [
      "D>G",
      "D<G",
      "Cannot be determined",
      "D=G"
    ],
    "correct": 1,
    "explanation": "D=E, E<F, F=G, so D<G."
  },
  {
    "id": 78,
    "difficulty": "Very Hard",
    "question": "In a code, P@Q means P>Q, P#Q means P<Q, P$Q means P=Q. If 'W@X, X$Y, Y#Z', what is the relationship between W and Z?",
    "options": [
      "W>Z",
      "W<Z",
      "W=Z",
      "Cannot be determined"
    ],
    "correct": 3,
    "explanation": "W>X, X=Y, Y<Z. Since W>X only and X=Y<Z, W vs Z is not fixed — cannot be determined."
  },
  {
    "id": 79,
    "difficulty": "Very Hard",
    "question": "In a code, P@Q means P>Q, P#Q means P<Q, P$Q means P=Q. If 'H#I, I@J, J@K', what is the relationship between H and K?",
    "options": [
      "H>K",
      "H<K",
      "H=K",
      "Cannot be determined"
    ],
    "correct": 3,
    "explanation": "H<I, I>J, J>K. I>J>K but H<I only, so H vs K cannot be determined."
  },
  {
    "id": 80,
    "difficulty": "Very Hard",
    "question": "In a code, P@Q means P>Q, P#Q means P<Q, P$Q means P=Q. If 'S$T, T$U, U@V', what is the relationship between S and V?",
    "options": [
      "S>V",
      "S<V",
      "S=V",
      "Cannot be determined"
    ],
    "correct": 0,
    "explanation": "S=T=U, U>V, so S>V."
  },
  {
    "id": 81,
    "difficulty": "Very Hard",
    "question": "Coding rule: every 3rd letter (3rd, 6th, 9th...) is replaced by its reverse-alphabet letter (A=Z...); of the remaining letters, vowels shift forward by 2 and consonants shift backward by 1. How is 'ABSOLUTE' coded?",
    "options": [
      "ZARNKTSD",
      "CAHQKFSG",
      "CASQKUSG",
      "ZYHLOFGV"
    ],
    "correct": 1,
    "explanation": "Apply the 3rd-letter reverse-rule and the vowel/consonant shift rule to each letter of 'ABSOLUTE' in order to get CAHQKFSG."
  },
  {
    "id": 82,
    "difficulty": "Very Hard",
    "question": "Coding rule: every 3rd letter (3rd, 6th, 9th...) is replaced by its reverse-alphabet letter (A=Z...); of the remaining letters, vowels shift forward by 2 and consonants shift backward by 1. How is 'KEYBOARD' coded?",
    "options": [
      "PVBYLZIW",
      "JGBAQZQC",
      "JGYAQAQC",
      "JDXANZQC"
    ],
    "correct": 1,
    "explanation": "Apply the 3rd-letter reverse-rule and the vowel/consonant shift rule to each letter of 'KEYBOARD' in order to get JGBAQZQC."
  },
  {
    "id": 83,
    "difficulty": "Very Hard",
    "question": "Coding rule: every 3rd letter (3rd, 6th, 9th...) is replaced by its reverse-alphabet letter (A=Z...); of the remaining letters, vowels shift forward by 2 and consonants shift backward by 1. How is 'MOUNTAIN' coded?",
    "options": [
      "LQUMSAKM",
      "LNTMSZHM",
      "LQFMSZKM",
      "NLFMGZRM"
    ],
    "correct": 2,
    "explanation": "Apply the 3rd-letter reverse-rule and the vowel/consonant shift rule to each letter of 'MOUNTAIN' in order to get LQFMSZKM."
  },
  {
    "id": 84,
    "difficulty": "Very Hard",
    "question": "Coding rule: every 3rd letter (3rd, 6th, 9th...) is replaced by its reverse-alphabet letter (A=Z...); of the remaining letters, vowels shift forward by 2 and consonants shift backward by 1. How is 'TELESCOP' coded?",
    "options": [
      "SGLGRCQO",
      "GVOVHXLK",
      "SGOGRXQO",
      "SDKDRBNO"
    ],
    "correct": 2,
    "explanation": "Apply the 3rd-letter reverse-rule and the vowel/consonant shift rule to each letter of 'TELESCOP' in order to get SGOGRXQO."
  },
  {
    "id": 85,
    "difficulty": "Very Hard",
    "question": "Coding rule: every 3rd letter (3rd, 6th, 9th...) is replaced by its reverse-alphabet letter (A=Z...); of the remaining letters, vowels shift forward by 2 and consonants shift backward by 1. How is 'BUTTERFL' coded?",
    "options": [
      "YFGGVIUO",
      "AWGSGIEK",
      "ATSSDQEK",
      "AWTSGREK"
    ],
    "correct": 1,
    "explanation": "Apply the 3rd-letter reverse-rule and the vowel/consonant shift rule to each letter of 'BUTTERFL' in order to get AWGSGIEK."
  },
  {
    "id": 86,
    "difficulty": "Very Hard",
    "question": "Coding rule: every 3rd letter (3rd, 6th, 9th...) is replaced by its reverse-alphabet letter (A=Z...); of the remaining letters, vowels shift forward by 2 and consonants shift backward by 1. How is 'CHOCOLAT' coded?",
    "options": [
      "BGOBQLCS",
      "XSLXLOZG",
      "BGNBNKZS",
      "BGLBQOCS"
    ],
    "correct": 3,
    "explanation": "Apply the 3rd-letter reverse-rule and the vowel/consonant shift rule to each letter of 'CHOCOLAT' in order to get BGLBQOCS."
  },
  {
    "id": 87,
    "difficulty": "Very Hard",
    "question": "Coding rule: every 3rd letter (3rd, 6th, 9th...) is replaced by its reverse-alphabet letter (A=Z...); of the remaining letters, vowels shift forward by 2 and consonants shift backward by 1. How is 'DASHBOAR' coded?",
    "options": [
      "CCHGALCQ",
      "CZRGANZQ",
      "WZHSYLZI",
      "CCSGAOCQ"
    ],
    "correct": 0,
    "explanation": "Apply the 3rd-letter reverse-rule and the vowel/consonant shift rule to each letter of 'DASHBOAR' in order to get CCHGALCQ."
  },
  {
    "id": 88,
    "difficulty": "Very Hard",
    "question": "Coding rule: every 3rd letter (3rd, 6th, 9th...) is replaced by its reverse-alphabet letter (A=Z...); of the remaining letters, vowels shift forward by 2 and consonants shift backward by 1. How is 'FRAMEWOR' coded?",
    "options": [
      "EQALGWQQ",
      "EQZLDVNQ",
      "UIZNVDLI",
      "EQZLGDQQ"
    ],
    "correct": 3,
    "explanation": "Apply the 3rd-letter reverse-rule and the vowel/consonant shift rule to each letter of 'FRAMEWOR' in order to get EQZLGDQQ."
  },
  {
    "id": 89,
    "difficulty": "Very Hard",
    "question": "Coding rule: every 3rd letter (3rd, 6th, 9th...) is replaced by its reverse-alphabet letter (A=Z...); of the remaining letters, vowels shift forward by 2 and consonants shift backward by 1. How is 'GRAVITAT' coded?",
    "options": [
      "TIZERGZG",
      "FQAUKTCS",
      "FQZUKGCS",
      "FQZUHSZS"
    ],
    "correct": 2,
    "explanation": "Apply the 3rd-letter reverse-rule and the vowel/consonant shift rule to each letter of 'GRAVITAT' in order to get FQZUKGCS."
  },
  {
    "id": 90,
    "difficulty": "Very Hard",
    "question": "Coding rule: every 3rd letter (3rd, 6th, 9th...) is replaced by its reverse-alphabet letter (A=Z...); of the remaining letters, vowels shift forward by 2 and consonants shift backward by 1. How is 'HOSPITAL' coded?",
    "options": [
      "GQSOKTCK",
      "GQHOKGCK",
      "GNROHSZK",
      "SLHKRGZO"
    ],
    "correct": 1,
    "explanation": "Apply the 3rd-letter reverse-rule and the vowel/consonant shift rule to each letter of 'HOSPITAL' in order to get GQHOKGCK."
  },
  {
    "id": 91,
    "difficulty": "Very Hard",
    "question": "In a spy network, agents refer to 'gold' as 'RIVER', 'silver' as 'MOUNTAIN', and 'diamond' as 'FOREST'. A message reads: 'Deliver the RIVER and FOREST to the safehouse, leave the MOUNTAIN behind.' What is being left behind?",
    "options": [
      "Gold",
      "Silver",
      "Diamond",
      "River"
    ],
    "correct": 1,
    "explanation": "'MOUNTAIN' codes for 'silver', and the message says leave the MOUNTAIN behind — so silver is left behind."
  },
  {
    "id": 92,
    "difficulty": "Very Hard",
    "question": "In an office code, 'RED FILE' means urgent task, 'BLUE FILE' means pending task, and 'GREEN FILE' means completed task. A memo says: 'Move the GREEN FILE to archive and prioritize the RED FILE.' Which task should be prioritized?",
    "options": [
      "Completed task",
      "Pending task",
      "Urgent task",
      "Archived task"
    ],
    "correct": 2,
    "explanation": "'RED FILE' means urgent task, and the memo says prioritize the RED FILE, so the urgent task should be prioritized."
  },
  {
    "id": 93,
    "difficulty": "Very Hard",
    "question": "In a classroom code, students call Monday 'Alpha', Wednesday 'Beta', and Friday 'Gamma'. The teacher says: 'We have a test on Beta, and the result comes out on Gamma.' On which day does the result come out?",
    "options": [
      "Monday",
      "Wednesday",
      "Friday",
      "Tuesday"
    ],
    "correct": 2,
    "explanation": "'Gamma' codes for Friday, and the result comes out on Gamma, so the result comes out on Friday."
  },
  {
    "id": 94,
    "difficulty": "Very Hard",
    "question": "A courier company uses codes: 'Package A' for documents, 'Package B' for electronics, and 'Package C' for fragile items. A dispatch note reads: 'Handle Package C with care; Package A can wait until tomorrow.' Which item needs careful handling?",
    "options": [
      "Documents",
      "Electronics",
      "Fragile items",
      "All items"
    ],
    "correct": 2,
    "explanation": "'Package C' codes for fragile items, and the note says handle Package C with care, so fragile items need careful handling."
  },
  {
    "id": 95,
    "difficulty": "Very Hard",
    "question": "In a family code, grandmother is called 'Sunrise', mother is called 'Sunset', and daughter is called 'Moonlight'. A note says: 'Sunrise will visit Moonlight while Sunset is at work.' Who is visiting whom?",
    "options": [
      "Mother visits daughter",
      "Grandmother visits daughter",
      "Daughter visits mother",
      "Grandmother visits mother"
    ],
    "correct": 1,
    "explanation": "'Sunrise'=grandmother, 'Moonlight'=daughter; the note says Sunrise will visit Moonlight, so grandmother visits daughter."
  },
  {
    "id": 96,
    "difficulty": "Very Hard",
    "question": "In a factory, Machine 1 is coded 'Falcon', Machine 2 is coded 'Eagle', and Machine 3 is coded 'Hawk'. The supervisor logs: 'Falcon is under maintenance; Hawk produced the most units; Eagle is idle.' Which machine produced the most units?",
    "options": [
      "Machine 1",
      "Machine 2",
      "Machine 3",
      "None"
    ],
    "correct": 2,
    "explanation": "'Hawk' codes for Machine 3, and the log says Hawk produced the most units, so Machine 3 produced the most."
  },
  {
    "id": 97,
    "difficulty": "Very Hard",
    "question": "In a hospital code, 'Blue Code' means cardiac emergency, 'Red Code' means fire emergency, and 'White Code' means security threat. An announcement says: 'All staff respond to Red Code on the third floor; Blue Code has been resolved.' What emergency needs a response now?",
    "options": [
      "Security threat",
      "Fire emergency",
      "Cardiac emergency",
      "No emergency"
    ],
    "correct": 1,
    "explanation": "'Red Code' means fire emergency, and staff are told to respond to Red Code, so the fire emergency needs a response."
  },
  {
    "id": 98,
    "difficulty": "Very Hard",
    "question": "In a coded diary, 'Project X' means the marketing plan, 'Project Y' means the budget report, and 'Project Z' means the hiring plan. An entry reads: 'Project Y is due Monday; Project Z was postponed; Project X is in progress.' Which project was postponed?",
    "options": [
      "Marketing plan",
      "Budget report",
      "Hiring plan",
      "None"
    ],
    "correct": 2,
    "explanation": "'Project Z' codes for the hiring plan, and the entry says Project Z was postponed, so the hiring plan was postponed."
  },
  {
    "id": 99,
    "difficulty": "Very Hard",
    "question": "In a chess club's code, 'King's Gambit' means the opening round, 'Queen's Move' means the semifinal, and 'Check Mate' means the final round. A notice reads: 'King's Gambit concluded yesterday; Check Mate starts this weekend.' Which round starts this weekend?",
    "options": [
      "Opening round",
      "Semifinal",
      "Final round",
      "No round"
    ],
    "correct": 2,
    "explanation": "'Check Mate' codes for the final round, and the notice says Check Mate starts this weekend, so the final round starts this weekend."
  },
  {
    "id": 100,
    "difficulty": "Very Hard",
    "question": "In a farm's log, 'Field 1' is coded 'Amber', 'Field 2' is coded 'Crimson', and 'Field 3' is coded 'Emerald'. The farmer notes: 'Emerald was harvested first; Amber will be harvested last; Crimson is being harvested now.' Which field is currently being harvested?",
    "options": [
      "Field 1",
      "Field 2",
      "Field 3",
      "None"
    ],
    "correct": 1,
    "explanation": "'Crimson' codes for Field 2, and the note says Crimson is being harvested now, so Field 2 is currently being harvested."
  }
];
