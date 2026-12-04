import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ALL_TOPIC_IDS } from '../data/topicLoaders';
import { useTopicData } from '../utils/useTopicData';
import { sittingKey, sittingParts } from '../utils/papers';
import './TopicPage.css';
import './PapersPage.css';

const MIN_QUESTIONS = 10;
const POSITIVE_OPTIONS = [1, 2, 3, 4];
const NEGATIVE_OPTIONS = [0, 0.25, 0.5, 1];

// Previous-year sittings rebuilt from the practice questions' exam tags
function PapersPage() {
  const { data, loading } = useTopicData(ALL_TOPIC_IDS);
  const [family, setFamily] = useState('all');
  const [pos, setPos] = useState(2);
  const [neg, setNeg] = useState(0.5);

  const papers = useMemo(() => {
    const counts = {};
    ALL_TOPIC_IDS.forEach(id => (data[id]?.practiceQuestions || []).forEach(q => {
      const key = sittingKey(q.exam);
      if (key) counts[key] = (counts[key] || 0) + 1;
    }));
    return Object.entries(counts)
      .filter(([, n]) => n >= MIN_QUESTIONS)
      .map(([key, count]) => ({ key, count, ...sittingParts(key) }))
      .sort((a, b) => b.time - a.time || a.key.localeCompare(b.key));
  }, [data]);

  const families = [...new Set(papers.map(p => p.family))].sort();
  const shown = family === 'all' ? papers : papers.filter(p => p.family === family);

  return (
    <div className="topic-page papers-page">
      <div className="tp-header">
        <Link to="/mock-test" className="back-link">← Mock Test</Link>
        <h1>🗂 Previous-Year Papers</h1>
        <p className="tp-subtitle">
          {loading
            ? 'Loading papers…'
            : `${papers.length} exam sittings rebuilt from the maths questions (sittings with ${MIN_QUESTIONS}+ questions). Timed at 1 minute per question.`}
        </p>
      </div>

      <div className="pp-controls">
        <div className="pp-chips">
          {['all', ...families].map(f => (
            <button key={f} className={`pq-chip ${family === f ? 'active' : ''}`} onClick={() => setFamily(f)}>
              {f === 'all' ? `All (${papers.length})` : `${f} (${papers.filter(p => p.family === f).length})`}
            </button>
          ))}
        </div>
        <div className="pp-marking">
        <label className="pp-neg">
          Marks per correct
          <select className="pq-select" value={pos} onChange={e => setPos(Number(e.target.value))}>
            {POSITIVE_OPTIONS.map(p => <option key={p} value={p}>+{p} per correct</option>)}
          </select>
        </label>
        <label className="pp-neg">
          Negative marking
          <select className="pq-select" value={neg} onChange={e => setNeg(Number(e.target.value))}>
            {NEGATIVE_OPTIONS.map(n => <option key={n} value={n}>{n === 0 ? 'None' : `−${n} per wrong`}</option>)}
          </select>
        </label>
        </div>
      </div>

      <div className="pp-list">
        {shown.map(p => (
          <div key={p.key} className="pp-row">
            <div className="pp-info">
              <span className="pp-family">{p.family}</span>
              <span className="pp-date">{p.date}{p.shift && ` · ${p.shift}`}</span>
            </div>
            <span className="pp-count">{p.count} Qs · {p.count * pos} marks · {p.count} min</span>
            <Link className="pq-btn primary pp-start" to={`/mock-test?paper=${encodeURIComponent(p.key)}&pos=${pos}&neg=${neg}`}>
              Start →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PapersPage;
