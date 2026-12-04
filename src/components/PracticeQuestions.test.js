import { render, screen, fireEvent } from '@testing-library/react';
import PracticeQuestions from './PracticeQuestions';
import { usePracticeProgress } from '../utils/usePracticeProgress';

const questions = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  question: `Question number ${i + 1}?`,
  options: ['10', '20', '30', '40'],
  correct: 1,
  answer: '20',
  solution: 'Step one\nStep two',
  exam: i % 2 ? 'CGL - 1 Jan 2024 - Shift 1' : 'CHSL - 2 Feb 2024 - Shift 2',
  difficulty: i < 4 ? 'Easy' : 'Hard',
}));

function Harness() {
  const progress = usePracticeProgress('test-topic');
  return <PracticeQuestions questions={questions} progress={progress} mode="practice" />;
}

beforeEach(() => localStorage.clear());

test('marks a correct and a wrong answer', () => {
  render(<Harness />);
  const cards = document.querySelectorAll('.pq-card');
  fireEvent.click(cards[0].querySelectorAll('.pq-option')[1]); // right
  fireEvent.click(cards[1].querySelectorAll('.pq-option')[0]); // wrong
  expect(cards[0]).toHaveTextContent('✓ Correct');
  expect(cards[1]).toHaveTextContent('✗ Wrong');
  expect(JSON.parse(localStorage.getItem('examprep_practice_test-topic')).attempts).toEqual({ 1: 1, 2: 0 });
});

test('Wrong filter shows only wrongly answered questions', () => {
  render(<Harness />);
  const cards = document.querySelectorAll('.pq-card');
  fireEvent.click(cards[0].querySelectorAll('.pq-option')[0]);
  fireEvent.click(screen.getByRole('button', { name: 'Wrong' }));
  expect(document.querySelectorAll('.pq-card')).toHaveLength(1);
  expect(screen.getByText('Question number 1?')).toBeInTheDocument();
});

test('Difficulty filter and Go to question work', () => {
  render(<Harness />);
  fireEvent.change(screen.getByDisplayValue('All levels'), { target: { value: 'Easy' } });
  expect(document.querySelectorAll('.pq-card')).toHaveLength(4);
  fireEvent.change(screen.getByDisplayValue('Easy'), { target: { value: 'all' } });
  fireEvent.change(screen.getByPlaceholderText('e.g. 25'), { target: { value: '12' } });
  fireEvent.click(screen.getByRole('button', { name: 'Go' }));
  expect(screen.getByText('Question number 12?')).toBeInTheDocument();
});
