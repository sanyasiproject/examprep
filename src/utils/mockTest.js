import { sittingKey, sittingParts } from './papers';

export const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];

// Difficulty bucket for a question ('Very Hard' counts as Hard)
export const difficultyOf = q => (q.difficulty === 'Very Hard' ? 'Hard' : q.difficulty);

// Exam family and year of a past-exam question, or null for untagged questions
export function examOf(q) {
  const key = sittingKey(q.exam);
  if (!key) return null;
  const { family, time } = sittingParts(key);
  return { family, year: time ? new Date(time).getFullYear() : null };
}

// Whether a question passes the difficulty / exam / year filters ('all' means no filter)
export function matchesFilters(q, { difficulty = 'all', exam = 'all', year = 'all' }) {
  if (difficulty !== 'all' && difficultyOf(q) !== difficulty) return false;
  if (exam === 'all' && year === 'all') return true;
  const e = examOf(q);
  if (!e) return false;
  if (exam !== 'all' && e.family !== exam) return false;
  if (year !== 'all' && e.year !== Number(year)) return false;
  return true;
}

// Exam families and years present in a pool, sorted for the filter dropdowns
export function filterOptions(pool) {
  const exams = new Set();
  const years = new Set();
  pool.forEach(q => {
    const e = examOf(q);
    if (!e) return;
    exams.add(e.family);
    if (e.year) years.add(e.year);
  });
  return { exams: [...exams].sort(), years: [...years].sort((a, b) => b - a) };
}

// Indexes of the slowest questions, most time first (unvisited questions are skipped)
export function slowestQuestions(qTimes, n = 5) {
  return Object.entries(qTimes)
    .filter(([, s]) => s > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, n)
    .map(([i]) => Number(i));
}

const ACTIVE_QS_KEY = 'examprep_active_test_questions';
const ACTIVE_STATE_KEY = 'examprep_active_test';

// Questions of the unfinished test (saved once when a test starts)
export function saveActiveQuestions(questions) {
  try { localStorage.setItem(ACTIVE_QS_KEY, JSON.stringify(questions)); } catch { /* storage unavailable */ }
}

// Answers, marks, timer and position of the unfinished test (saved as it changes)
export function saveActiveState(state) {
  try { localStorage.setItem(ACTIVE_STATE_KEY, JSON.stringify(state)); } catch { /* storage unavailable */ }
}

// The unfinished test, or null when there is none
export function loadActiveTest() {
  try {
    const questions = JSON.parse(localStorage.getItem(ACTIVE_QS_KEY));
    const state = JSON.parse(localStorage.getItem(ACTIVE_STATE_KEY));
    if (!Array.isArray(questions) || !questions.length || !state || !(state.timeLeft > 0)) return null;
    return { questions, ...state };
  } catch {
    return null;
  }
}

export function clearActiveTest() {
  try {
    localStorage.removeItem(ACTIVE_QS_KEY);
    localStorage.removeItem(ACTIVE_STATE_KEY);
  } catch { /* storage unavailable */ }
}
