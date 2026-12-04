import {
  matchesFilters, filterOptions, slowestQuestions,
  saveActiveQuestions, saveActiveState, loadActiveTest, clearActiveTest,
} from './mockTest';

const cgl = { difficulty: 'Hard', exam: 'CGL - 12 Sep 2023 - Shift 2' };
const chsl = { difficulty: 'Easy', exam: 'CHSL - 3 Jul 2024 - Shift 1' };
const mcq = { difficulty: 'Very Hard' };

test('difficulty filter treats Very Hard as Hard', () => {
  expect(matchesFilters(mcq, { difficulty: 'Hard' })).toBe(true);
  expect(matchesFilters(chsl, { difficulty: 'Hard' })).toBe(false);
});

test('exam and year filters need a past-exam tag', () => {
  expect(matchesFilters(cgl, { exam: 'CGL' })).toBe(true);
  expect(matchesFilters(cgl, { exam: 'CGL', year: '2024' })).toBe(false);
  expect(matchesFilters(chsl, { year: '2024' })).toBe(true);
  expect(matchesFilters(mcq, { exam: 'CGL' })).toBe(false);
  expect(matchesFilters(mcq, {})).toBe(true);
});

test('filter options list exam families and years, newest year first', () => {
  expect(filterOptions([cgl, chsl, mcq])).toEqual({ exams: ['CGL', 'CHSL'], years: [2024, 2023] });
});

test('slowest questions are ordered by time and skip zero', () => {
  expect(slowestQuestions({ 0: 10, 1: 95, 2: 0, 3: 40 }, 2)).toEqual([1, 3]);
});

test('unfinished test saves, loads and clears', () => {
  saveActiveQuestions([cgl]);
  saveActiveState({ answers: { 0: 1 }, timeLeft: 120 });
  expect(loadActiveTest()).toMatchObject({ questions: [cgl], answers: { 0: 1 }, timeLeft: 120 });
  clearActiveTest();
  expect(loadActiveTest()).toBeNull();
});

test('a saved test with no time left is not offered', () => {
  saveActiveQuestions([cgl]);
  saveActiveState({ answers: {}, timeLeft: 0 });
  expect(loadActiveTest()).toBeNull();
  clearActiveTest();
});
