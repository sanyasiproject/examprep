import { netScore, formatMarks, showScore } from './scoring';

test('SSC style +2 / −0.5: 5 correct, 2 wrong = 9', () => {
  expect(netScore(5, 2, 2, 0.5)).toBe(9);
});

test('+1 with no negative marking equals the number correct', () => {
  expect(netScore(7, 3, 1, 0)).toBe(7);
});

test('+1 / −0.25: 10 correct, 4 wrong = 9', () => {
  expect(netScore(10, 4, 1, 0.25)).toBe(9);
});

test('score can go negative and keeps two decimals', () => {
  expect(netScore(0, 3, 2, 0.5)).toBe(-1.5);
  expect(netScore(1, 3, 1, 0.33)).toBe(0.01);
});

test('marks label shows a sign', () => {
  expect(formatMarks(2)).toBe('+2');
  expect(formatMarks(-0.5)).toBe('−0.5');
  expect(formatMarks(0)).toBe('0');
});

test('score display uses a real minus sign', () => {
  expect(showScore(-1.5)).toBe('−1.5');
  expect(showScore(9)).toBe('9');
});
