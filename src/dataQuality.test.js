// Runs the same rules as `npm run check-data` over every topic's practice questions
const { problems } = require('../scripts/check-data');

test('all practice questions pass the data-quality rules', () => {
  expect(problems).toEqual([]);
});
