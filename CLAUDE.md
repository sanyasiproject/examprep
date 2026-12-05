# ExamPrepPro - Complete Project Guide

## Project Overview
React exam prep app for competitive exams (SSC, Bank PO, IBPS, CAT). Dark/light theme, no backend — all data in JS files, user preferences in localStorage.

## Tech Stack
- React (create-react-app), React Router
- No backend, no database
- localStorage for: favorites, theme, test history, wrong answers, practice progress
- Topic data is code-split: each topic file loads on demand via `src/data/topicLoaders.js`

---

## Architecture & File Map

### Routing (src/App.js)
```
/                → Home.js
/subjects        → Subjects.js
/subjects/:id    → SubjectDetail.js
/topic/:topicId  → TopicPage.js
/mock-test       → MockTestPage.js
/dashboard       → DashboardPage.js
/favorites       → FavoritesPage.js
/search          → SearchPage.js
/papers          → PapersPage.js   (previous-year sittings → /mock-test?paper=<sitting>&neg=<penalty>)
/revise          → RevisePage.js   (retry every wrong practice answer)
```
All pages except Home/Subjects/SubjectDetail are lazy-loaded (`React.lazy` in App.js), so each page must import the CSS it uses — e.g. Mock Test, Dashboard and Favorites import `TopicPage.css` for the shared `mcq-option` styles.

### Key Files
| File | Purpose |
|------|---------|
| `src/data/subjects.js` | Master list of subjects & topics. Set `available: true` to enable a topic |
| `src/data/topicLoaders.js` | **Single registry of topic data**: `'topic-id': () => import('./file')`. Every page loads data through it |
| `src/data/practiceCounts.js` | Generated: practice-question count per topic (for topic cards). Regenerate with `npm run practice-counts` |
| `src/utils/useTopicData.js` | Hook: `useTopicData(ids)` → `{ data: {topicId: module}, loading }` |
| `src/utils/usePracticeProgress.js` | Hook: per-topic practice attempts + solved list, page size; saved in localStorage |
| `src/utils/practiceStorage.js` | Read-only helpers for saved practice progress (Dashboard, topic cards) |
| `src/components/PracticeQuestions.js` | Practice/Solved tabs: filters, pagination, go-to, timer, favourites, `|`-row tables |
| `src/components/PracticeStats.js` | Dashboard "Practice" tab: per-topic attempted/correct/wrong/accuracy |
| `src/pages/PapersPage.js` | Lists exam sittings (≥10 questions) from practice questions' `exam` tags; starts them in Mock Test |
| `src/pages/RevisePage.js` | All wrong practice answers across topics; a correct retry updates that topic's progress |
| `src/components/ProgressBackup.js` | Dashboard Export/Import of all `examprep_*` localStorage data as JSON |
| `src/utils/papers.js` | `sittingKey(exam)` normalises tags like "CPO - 03 Oct 2023 - Shift 1" → "CPO - 3 Oct 2023 - Shift 1" |
| `scripts/check-data.js` | `npm run check-data`: quality rules for every practice question (also run by `npm test`) |
| `src/pages/SearchPage.js` | Search across every question (loads all topics on that page only) |
| `src/pages/TopicPage.js` | Renders ANY topic — loads its data with `useTopicData([topicId])` |
| `src/pages/TopicPage.css` | All topic page styles (theory, formulas, MCQs, favorites, score tracker) |
| `src/pages/MockTestPage.js` | Mock test setup → test → results → PDF export. Topics grouped by subject |
| `src/pages/MockTestPage.css` | Mock test styles + `@media print` for PDF |
| `src/pages/DashboardPage.js` | Performance overview, test history, wrong answers review |
| `src/pages/DashboardPage.css` | Dashboard styles |
| `src/pages/FavoritesPage.js` | Favorites page — looks up questions from data files by key |
| `src/pages/Home.js` | Landing page with dynamic stats |
| `src/components/Navbar.js` | Nav links + dark/light mode toggle |
| `src/index.css` | CSS variables for dark & light themes |
| `public/index.html` | Inline script sets theme before React loads |

### Data Files (src/data/)
Each topic has its own file exporting:
```js
export const theory = [{title, content}, ...];        // array of sections
export const formulas = [{name, formula, note}, ...];  // older files use {title, formula, description} — both render; or `wordList` for vocabulary
export const sampleQuestions = [{id, question, solution}, ...]; // 5 solved examples
export const practiceQuestions = [{id, question, options, correct, answer, solution, exam, difficulty}, ...]; // math topics (see below)
export const easyMcqQuestions = [{id, question, options, correct, explanation, difficulty}, ...]; // 100 MCQs ([] for math)
export const mcqQuestions = [{id, question, options, correct, explanation, difficulty}, ...];     // 100 MCQs ([] for math)
```

### Practice questions (math topics)
- Source: Rakesh Yadav quant book (SSC previous-year questions), English only; every entry checked against the book's answer key and re-solved independently. Solutions are rewritten, not copied.
- 2025–26 papers (212 sittings; coaching reconstructions tagged "(Memory-based)", CGL Tier I 2026 PDFs tagged "(Unverified)" because their source is unconfirmed), 2023 papers (CGL, CHSL, MTS; 162 sittings) and 2024 papers (CGL, CGL Tier II, CHSL, CHSL Tier II, MTS, GD, CPO; 151 sittings): maths sections of the official response-sheet PDFs, each question re-solved and checked against the paper's ticked answer; Hindi/regional-medium papers translated to English; questions with unreadable charts, missing figures or cut-off text left out.
- Format: `{ id, question, options: [4], correct: 0-3, answer (= options[correct]), solution: "step\nstep", exam: "CHSL - 1 July 2024 - Shift 1", difficulty: "Easy"|"Medium"|"Hard" }`
- `difficulty` is a judgement (each question read and rated individually), not from the book.
- Permutation & Combination has 100 original questions (exam: "Practice set") — the book has no such chapter.
- Combined chapters keep book numbering with offsets: Speed-Time-Distance (Boats 201+, Train 251+, Race 301+), Number System (HCF/LCM 251+), Geometry (Mensuration 201+, Coordinate 401+), Time & Work (Work & Wages 101+).
- Data Interpretation questions embed their chart as `a | b | c` rows; PracticeQuestions renders 2+ such rows as a table.
- Rules: no Hindi, 4 options, `answer === options[correct]`, the correct option text must not appear twice, solutions never mention "the book".

All data files:

**Mathematics (18 files)**
- `speedTimeDistance.js`, `percentage.js`, `profitLoss.js`, `simpleCompoundInterest.js`, `timeWork.js`
- `ratioAndProportion.js`, `pipesCisterns.js`, `mixturesAlligations.js`, `numberSystem.js`
- `algebra.js`, `geometry.js`, `permutationCombination.js`, `probability.js`, `trigonometry.js`, `dataInterpretation.js`
- `partnership.js`, `ages.js`, `average.js`

**English (6 files)**
- `readingComprehension.js`, `grammar.js`, `sentenceCorrection.js`, `paraJumbles.js`, `clozeTest.js`
- `vocabulary.js` (special: exports `wordList` instead of `formulas`, has 500 words with {word, meaning, example, difficulty})

**Logical Reasoning (8 files)**
- `seriesReasoning.js`, `bloodRelations.js`, `codingDecoding.js`, `directionSense.js`
- `seatingArrangement.js`, `syllogism.js`, `puzzles.js`, `inequality.js`

**General Awareness (6 files)**
- `currentAffairs.js`, `indianHistory.js`, `geography.js`, `indianPolity.js`, `economy.js`, `science.js`

---

## How to Add a New Topic

### Step 1: Create data file
Create `src/data/newTopic.js` with exports: `theory`, `formulas`, `sampleQuestions`, `practiceQuestions`, `easyMcqQuestions`, `mcqQuestions` (empty arrays are fine)

### Step 2: Enable in subjects.js
In `src/data/subjects.js`, find the topic and set `available: true`. If adding a brand new topic, add it to the correct subject's `topics` array with `{ id: "topic-id", name: "Topic Name", available: true, icon: "emoji" }`.

### Step 3: Register the loader (one line)
In `src/data/topicLoaders.js` add:
```js
'topic-id': () => import('./newTopic'),
```
Topic, Mock Test, Favorites, Dashboard and Search all pick it up from there.

### Step 4: If it has practice questions
Run `npm run practice-counts` so the topic card shows its total.

No routing changes needed — TopicPage handles all topics dynamically.

---

## How to Add a New Subject Section
1. Add new subject object in `src/data/subjects.js` with id, name, icon, color, description, topics array
2. Topics within it follow the same "How to Add a New Topic" flow above
3. MockTestPage automatically groups topics by subject — no extra wiring needed

---

## How to Add a New Page/Feature
1. Create component in `src/pages/`
2. Add route in `src/App.js`
3. Add nav link in `src/components/Navbar.js`
4. Add CSS file or use existing

---

## Question Creation Rules

### Section Structure
- **easyMcqQuestions**: 100 questions — max 20 Easy + 80 Medium, shuffled
- **mcqQuestions**: 100 questions — 50 Hard + 50 Very Hard, shuffled
- IDs: 1-100 in each section independently

### MCQ Object Format
```js
{ id: 1, question: "...", options: ["A","B","C","D"], correct: 0-3, explanation: "...", difficulty: "Easy"|"Medium"|"Hard"|"Very Hard" }
```

### Important: explanation strings MUST be single-line (no newlines inside the string). Use regular double-quoted strings, NOT template literals.

### Theory Format
```js
[{ title: "Section Title", content: `Multiline content with **bold** and bullet points...` }, ...]
```

### Uniqueness Rules
- Every question tests a UNIQUE technique — no duplicates
- Max 2 questions of same broad sub-type
- "Same type with different numbers" = duplicate
- If pattern appears in Section 1, must NOT appear in Section 2

### Quality Rules
- All answers mathematically verified
- Wrong options must be plausible
- Correct answer index varies evenly across 0,1,2,3
- Questions shuffled within sections (not grouped by difficulty)
- Step-by-step explanations
- Real exam style (SSC, Bank PO, IBPS, CAT)

---

## Features Implemented

### Per-Topic Page (TopicPage.js)
- Theory (collapsible sections), Formulas, Solved Examples
- Easy & Medium MCQs (100), Hard & Very Hard MCQs (100) — tabs hidden when a topic has none (all math topics)
- Live score tracker (correct/wrong/remaining) — resets on refresh
- Favorites heart button on each MCQ
- Vocabulary topic has "Word List" tab instead of Formulas (500 words, search + difficulty filter)
- **Practice Questions** tab (math): instant check on click, ↺ Reset, Move to Solved, "Move correct to Solved", "Move all attempted to Solved"; filters (All / Not attempted / Correct / Wrong, exam, difficulty); 10/20/50/100 per page; Go to Q#; stopwatch with seconds per question; ♡ favourite. Progress persists in localStorage.
- **Solved** tab: questions moved out of Practice, with "Back to Practice"
- Tab row wraps on phones (≤768px)

### Subject page (SubjectDetail.js)
- Topic cards show "attempted / total practised · N solved" with a progress bar (totals from `practiceCounts.js`)

### Search (SearchPage.js)
- Searches all practice questions and MCQs (all words must match), optional topic filter, first 50 results with answer reveal and link to the topic

### Mock Test (MockTestPage.js)
- Select topics grouped by subject (Mathematics, English, Logical Reasoning, General Awareness)
- Per-subject "Select All" button + global "Select All"
- Choose question count (10/20/30/50/75/100 + custom input)
- Set timer (5-120 min presets + custom input)
- Test: timer, question nav grid, no topic tags during test
- Keyboard shortcuts: A/B/C/D select, arrows navigate
- Results: score summary, topic breakdown table, full answer sheet with tags + explanations
- Export as PDF (window.print with @media print styles, 40px side padding)
- Auto-saves test history and wrong answers to localStorage
- Pool = MCQs + practice questions; wrong practice answers are saved with section `practice`
- Marking: +1/+2/+3/+4 per correct and None/−0.25/−0.5/−1 per wrong (`src/utils/scoring.js` → `netScore`); history records `posMark`, `negMark`, net `score` and `maxScore`
- Last marking scheme picked on setup is saved in `examprep_marking` (`loadMarking`/`saveMarking`)
- Filters on setup: difficulty (Very Hard counts as Hard), exam family and year (past-exam questions only) via `src/utils/mockTest.js`
- Time per question counted each second the question is on screen; results show it per question, avg per Q and the 5 slowest
- Running test autosaves to `examprep_active_test` + `examprep_active_test_questions`; setup shows Resume / Discard (timer pauses while away); cleared on submit
- SSC-style palette: answered / not answered / not visited / marked / answered & marked; Mark for Review & Next button, `M` key
- Paper mode via `?paper=<sitting>&pos=<marks>&neg=<penalty>` (Papers page defaults to SSC-style +2 / −0.5): 1 minute per question

### Dashboard (DashboardPage.js)
- Overview: tests taken, questions attempted, correct/wrong, avg accuracy, avg time, marks trend chart (`MarksTrend`, last 20 tests with marks), topic performance bars
- Practice: totals and a per-topic table (attempted/total, correct, wrong, accuracy, solved) from practice progress, plus a "Revise my mistakes" link
- Backup panel: Export / Import progress (JSON file)
- Test History: list of past tests with date, score, topics
- Wrong Answers: auto-collected from mock tests, filter by topic, retry (auto-removes if correct), clear all

### Favorites (FavoritesPage.js)
- Stores only key strings in localStorage: `"topicId_section_qId"`
- Looks up question data from imported modules at render time
- Filter by topic, remove individual, remove all (localStorage.removeItem)
- Questions show as unsolved — must select and check answer

### Other
- Dark/Light mode toggle (Navbar) — persists in localStorage
- Home page stats calculated dynamically from subjects data
- Navbar: Home, Subjects, Mock Test, Papers, Dashboard, Search, Favorites, Theme Toggle
- Favorite keys use section `easy`, `hard` or `practice`

---

## localStorage Keys
| Key | Format | Purpose |
|-----|--------|---------|
| `examprep_favorites` | `["topicId_section_qId", ...]` | Favorited questions |
| `examprep_theme` | `"dark"` or `"light"` | Theme preference |
| `examprep_test_history` | `[{date, totalQ, attempted, correct, wrong, skipped, accuracy, timeTaken, topics}, ...]` | Mock test records |
| `examprep_wrong_answers` | `["topicId_section_qId", ...]` | Wrong answer keys from mock tests (section `easy`/`hard`/`practice`) |
| `examprep_practice_<topicId>` | `{ attempts: {qId: optionIndex}, solved: [qId, ...] }` | Practice progress per topic |
| `examprep_practice_page_size` | `10`/`20`/`50`/`100` | Practice questions per page |

---

## Current Status (38 topics)

### Mathematics (18 topics) ✅
Speed Time & Distance, Percentage, Profit & Loss, Simple & Compound Interest, Time & Work, Ratio & Proportion, Pipes & Cisterns, Mixtures & Alligations, Partnership, Problems on Ages, Average, Number System, Algebra, Geometry & Mensuration, Permutation & Combination, Probability, Trigonometry, Data Interpretation
- 15,050 practice questions across all 18 maths topics (2,960 from the book + 100 original Permutation & Combination + 3,614 from 2023, 3,438 from 2024 and 4,938 from 2025–26 papers). Old math MCQs were removed.

### English (6/6) ✅
Reading Comprehension, Grammar & Usage, Vocabulary (500 words + MCQs), Sentence Correction, Para Jumbles, Cloze Test

### Logical Reasoning (8/8) ✅
Blood Relations, Coding-Decoding, Direction Sense, Seating Arrangement, Syllogism, Puzzles, Inequality, Number & Letter Series

### General Awareness (6/6) ✅
Current Affairs, Indian History, Geography, Indian Polity, Economy & Banking, General Science

---

## Checks before committing
- `npm run check-data` — data rules (no Hindi, 4 distinct options, answer = options[correct], counts in sync)
- `npm test -- --watchAll=false` — app smoke test, data rules, practice-card behaviour (Jest needs the `react-router/dom` mapper in package.json and the TextEncoder polyfill in setupTests.js)
- `CI=true npm run build` — fails on any lint warning

---

## CSS Theme Variables (src/index.css)
Dark theme is default (`:root`). Light theme via `[data-theme="light"]`.
Key variables: `--bg`, `--bg-card`, `--bg-card-hover`, `--bg-section`, `--text`, `--text-muted`, `--text-dim`, `--border`, `--primary`, `--primary-dark`, `--primary-light`, `--navbar-bg`, `--primary-alpha`

---

## Potential Future Features
- Vocabulary flashcard mode with spaced repetition
- Notes per question (localStorage)
- PWA / offline support
- Formula quick sheet (all topics in one page)
