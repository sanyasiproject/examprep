# ExamPrepPro - Complete Project Guide

## Project Overview
React exam prep app for competitive exams (SSC, Bank PO, IBPS, CAT). Dark/light theme, no backend — all data in JS files, user preferences in localStorage.

## Tech Stack
- React (create-react-app), React Router
- No backend, no database
- localStorage for: favorites, theme, test history, wrong answers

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
```

### Key Files
| File | Purpose |
|------|---------|
| `src/data/subjects.js` | Master list of subjects & topics. Set `available: true` to enable a topic |
| `src/pages/TopicPage.js` | Renders ANY topic — imports all data files via `topicDataMap` |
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
export const formulas = [{title, formula, description}, ...];  // or `wordList` for vocabulary
export const sampleQuestions = [{id, question, solution}, ...]; // 5 solved examples
export const easyMcqQuestions = [{id, question, options, correct, explanation, difficulty}, ...]; // 100 MCQs
export const mcqQuestions = [{id, question, options, correct, explanation, difficulty}, ...];     // 100 MCQs
```

All data files:

**Mathematics (15 files)**
- `speedTimeDistance.js`, `percentage.js`, `profitLoss.js`, `simpleCompoundInterest.js`, `timeWork.js`
- `ratioAndProportion.js`, `pipesCisterns.js`, `mixturesAlligations.js`, `numberSystem.js`
- `algebra.js`, `geometry.js`, `permutationCombination.js`, `probability.js`, `trigonometry.js`, `dataInterpretation.js`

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
Create `src/data/newTopic.js` with exports: `theory`, `formulas`, `sampleQuestions`, `easyMcqQuestions`, `mcqQuestions`

### Step 2: Enable in subjects.js
In `src/data/subjects.js`, find the topic and set `available: true`. If adding a brand new topic, add it to the correct subject's `topics` array with `{ id: "topic-id", name: "Topic Name", available: true, icon: "emoji" }`.

### Step 3: Wire imports (4 files need changes)
Add to ALL of these files — import the data and add to `topicDataMap`:

1. **`src/pages/TopicPage.js`** — import + topicDataMap entry
2. **`src/pages/FavoritesPage.js`** — import + topicDataMap entry
3. **`src/pages/MockTestPage.js`** — import + topicDataMap entry
4. **`src/pages/DashboardPage.js`** — import + topicDataMap entry

Pattern:
```js
import * as newTopicData from '../data/newTopic';
// inside topicDataMap:
'topic-id': newTopicData,
```

That's it. No routing changes needed — TopicPage handles all topics dynamically.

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
- Easy & Medium MCQs (100), Hard & Very Hard MCQs (100)
- Live score tracker (correct/wrong/remaining) — resets on refresh
- Favorites heart button on each MCQ
- Vocabulary topic has "Word List" tab instead of Formulas (500 words, search + difficulty filter)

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

### Dashboard (DashboardPage.js)
- Overview: tests taken, questions attempted, correct/wrong, avg accuracy, avg time, topic performance bars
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
- Navbar: Home, Subjects, Mock Test, Dashboard, Favorites, Theme Toggle

---

## localStorage Keys
| Key | Format | Purpose |
|-----|--------|---------|
| `examprep_favorites` | `["topicId_section_qId", ...]` | Favorited questions |
| `examprep_theme` | `"dark"` or `"light"` | Theme preference |
| `examprep_test_history` | `[{date, totalQ, attempted, correct, wrong, skipped, accuracy, timeTaken, topics}, ...]` | Mock test records |
| `examprep_wrong_answers` | `["topicId_section_qId", ...]` | Wrong answer keys from mock tests |

---

## Current Status: COMPLETE (35 topics, 7,000 MCQs)

### Mathematics (15/15) ✅
Speed Time & Distance, Percentage, Profit & Loss, Simple & Compound Interest, Time & Work, Ratio & Proportion, Pipes & Cisterns, Mixtures & Alligations, Number System, Algebra, Geometry & Mensuration, Permutation & Combination, Probability, Trigonometry, Data Interpretation

### English (6/6) ✅
Reading Comprehension, Grammar & Usage, Vocabulary (500 words + MCQs), Sentence Correction, Para Jumbles, Cloze Test

### Logical Reasoning (8/8) ✅
Blood Relations, Coding-Decoding, Direction Sense, Seating Arrangement, Syllogism, Puzzles, Inequality, Number & Letter Series

### General Awareness (6/6) ✅
Current Affairs, Indian History, Geography, Indian Polity, Economy & Banking, General Science

---

## CSS Theme Variables (src/index.css)
Dark theme is default (`:root`). Light theme via `[data-theme="light"]`.
Key variables: `--bg`, `--bg-card`, `--bg-card-hover`, `--bg-section`, `--text`, `--text-muted`, `--text-dim`, `--border`, `--primary`, `--primary-dark`, `--primary-light`, `--navbar-bg`, `--primary-alpha`

---

## Potential Future Features
- Difficulty filter within topics (Easy/Medium/Hard/Very Hard)
- Vocabulary flashcard mode with spaced repetition
- Progress tracker per topic (outside mock tests)
- Notes per question (localStorage)
- Global search across all questions
- PWA / offline support
- Timed practice per single topic
- Formula quick sheet (all topics in one page)
