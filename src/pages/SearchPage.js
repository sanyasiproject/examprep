import React, { useState, useMemo, useDeferredValue } from 'react';
import { Link } from 'react-router-dom';
import { subjects } from '../data/subjects';
import { ALL_TOPIC_IDS } from '../data/topicLoaders';
import { useTopicData } from '../utils/useTopicData';
import { renderQuestion } from '../components/PracticeQuestions';
import '../components/PracticeQuestions.css';
import './TopicPage.css';
import './SearchPage.css';

const MAX_RESULTS = 50;
const allTopics = subjects.flatMap(s => s.topics.map(t => ({ ...t, subjectName: s.name })));
const topicName = (id) => allTopics.find(t => t.id === id)?.name || id;

// Every searchable question across all topics: practice questions and MCQs
function buildIndex(data) {
  const items = [];
  ALL_TOPIC_IDS.forEach(topicId => {
    const d = data[topicId];
    if (!d) return;
    const add = (list, kind, solutionKey) => (list || []).forEach(q => items.push({
      key: `${topicId}_${kind}_${q.id}`,
      topicId,
      kind,
      id: q.id,
      question: q.question,
      options: q.options || [],
      correct: q.correct,
      solution: q[solutionKey] || '',
      text: `${q.question} ${(q.options || []).join(' ')}`.toLowerCase(),
    }));
    add(d.practiceQuestions, 'practice', 'solution');
    add(d.easyMcqQuestions, 'easy', 'explanation');
    add(d.mcqQuestions, 'hard', 'explanation');
  });
  return items;
}

function SearchPage() {
  const [query, setQuery] = useState('');
  const [topicFilter, setTopicFilter] = useState('all');
  const [open, setOpen] = useState({});
  const deferredQuery = useDeferredValue(query);
  const { data, loading } = useTopicData(ALL_TOPIC_IDS);
  const index = useMemo(() => buildIndex(data), [data]);

  const words = deferredQuery.trim().toLowerCase().split(/\s+/).filter(w => w.length > 1);
  const matches = words.length === 0 ? [] : index.filter(item =>
    (topicFilter === 'all' || item.topicId === topicFilter) &&
    words.every(w => item.text.includes(w))
  );

  return (
    <div className="topic-page search-page">
      <div className="tp-header">
        <Link to="/" className="back-link">← Home</Link>
        <h1>🔎 Search Questions</h1>
        <p className="tp-subtitle">
          {loading ? 'Loading all questions…' : `Search ${index.length.toLocaleString()} questions across every topic`}
        </p>
      </div>

      <div className="sp-controls">
        <input
          className="sp-input"
          type="search"
          placeholder="e.g. train crosses platform, successive discount, HCF"
          value={query}
          onChange={e => setQuery(e.target.value)}
          autoFocus
        />
        <select className="sp-select" value={topicFilter} onChange={e => setTopicFilter(e.target.value)}>
          <option value="all">All topics</option>
          {allTopics.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
        </select>
      </div>

      {words.length > 0 && !loading && (
        <p className="sp-count">
          {matches.length === 0
            ? 'No questions match.'
            : `${matches.length.toLocaleString()} match${matches.length === 1 ? '' : 'es'}${matches.length > MAX_RESULTS ? ` — showing the first ${MAX_RESULTS}` : ''}`}
        </p>
      )}

      <div className="pq-list">
        {matches.slice(0, MAX_RESULTS).map(item => (
          <article key={item.key} className="pq-card">
            <header className="pq-card-head">
              <span className="pq-qno">Q{item.id}</span>
              <Link to={`/topic/${item.topicId}`} className="pq-exam">{topicName(item.topicId)}</Link>
              {item.kind !== 'practice' && <span className="pq-exam">MCQ</span>}
            </header>
            <div className="pq-question">{renderQuestion(item.question)}</div>
            <div className="pq-options">
              {item.options.map((opt, i) => (
                <div key={i} className={`pq-option ${open[item.key] && i === item.correct ? 'correct' : ''}`}>
                  <span className="pq-letter">{String.fromCharCode(65 + i)}</span>
                  <span className="pq-opt-text">{opt}</span>
                </div>
              ))}
            </div>
            <footer className="pq-card-foot">
              <button className="pq-btn ghost" onClick={() => setOpen(o => ({ ...o, [item.key]: !o[item.key] }))}>
                {open[item.key] ? 'Hide answer ▲' : 'Show answer ▼'}
              </button>
              <Link to={`/topic/${item.topicId}`} className="pq-btn sp-open">Open topic →</Link>
            </footer>
            {open[item.key] && item.solution && (
              <div className="pq-solution">
                <div className="pq-solution-title">Solution</div>
                <ol className="pq-steps">
                  {item.solution.split('\n').filter(s => s.trim()).map((s, i) => <li key={i}>{s}</li>)}
                </ol>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

export default SearchPage;
