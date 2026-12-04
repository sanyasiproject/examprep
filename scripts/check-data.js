// Checks every topic's practiceQuestions against the project's quality rules.
// Usage: npm run check-data   (exit code 1 when any rule fails)
const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '..', 'src', 'data');
const loaders = fs.readFileSync(path.join(dataDir, 'topicLoaders.js'), 'utf8');
const countsSrc = fs.readFileSync(path.join(dataDir, 'practiceCounts.js'), 'utf8');
const counts = JSON.parse(countsSrc.match(/practiceCounts = (\{[\s\S]*?\});/)[1]);

const DEVANAGARI = /[ऀ-ॿ]/;
const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];
const norm = (s) => String(s).toLowerCase().replace(/\s+/g, '');

const problems = [];
let total = 0;

for (const m of loaders.matchAll(/'([\w-]+)': \(\) => import\('\.\/(\w+)'\)/g)) {
  const [, topicId, file] = m;
  const src = fs.readFileSync(path.join(dataDir, `${file}.js`), 'utf8');
  const decls = src.match(/^export const practiceQuestions\b/gm) || [];
  if (decls.length > 1) problems.push(`${topicId}: practiceQuestions declared ${decls.length} times`);
  const block = src.match(/export const practiceQuestions = (\[[\s\S]*?\n\]);/);
  if (!block) continue;

  let questions;
  try { questions = JSON.parse(block[1]); } catch (e) { problems.push(`${topicId}: practiceQuestions is not valid JSON (${e.message})`); continue; }
  total += questions.length;

  if ((counts[topicId] || 0) !== questions.length) {
    problems.push(`${topicId}: practiceCounts says ${counts[topicId] || 0}, file has ${questions.length} — run npm run practice-counts`);
  }

  const ids = new Set();
  for (const q of questions) {
    const tag = `${topicId} Q${q.id}`;
    if (ids.has(q.id)) problems.push(`${tag}: duplicate id`);
    ids.add(q.id);
    if (!q.question || !q.solution) problems.push(`${tag}: missing question or solution`);
    if (!Array.isArray(q.options) || q.options.length !== 4) { problems.push(`${tag}: needs exactly 4 options`); continue; }
    if (!(q.correct >= 0 && q.correct <= 3)) problems.push(`${tag}: correct must be 0–3`);
    if (q.answer !== q.options[q.correct]) problems.push(`${tag}: answer does not equal options[correct]`);
    if (new Set(q.options.map(norm)).size !== 4) problems.push(`${tag}: options are not all different`);
    if (DEVANAGARI.test(JSON.stringify(q))) problems.push(`${tag}: contains Hindi (Devanagari) text`);
    if (/\bthe book\b/i.test(q.solution)) problems.push(`${tag}: solution mentions "the book"`);
    if (q.difficulty && !DIFFICULTIES.includes(q.difficulty)) problems.push(`${tag}: unknown difficulty "${q.difficulty}"`);
  }
}

if (problems.length) {
  console.error(`✗ ${problems.length} problem(s) in ${total} practice questions:`);
  problems.forEach(p => console.error('  - ' + p));
  process.exitCode = 1;
} else {
  console.log(`✓ ${total} practice questions pass every check`);
}

module.exports = { problems };
