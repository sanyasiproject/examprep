import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { subjects } from '../data/subjects';
import { useTopicData } from '../utils/useTopicData';
import { readPracticeProgress, topicsWithPracticeProgress, writePracticeAttempt } from '../utils/practiceStorage';
import { renderQuestion } from '../components/PracticeQuestions';
import '../components/PracticeQuestions.css';
import './TopicPage.css';

const topicName = (id) => subjects.flatMap(s => s.topics).find(t => t.id === id)?.name || id;

// Every practice question answered wrongly, across all topics, for a second try
function RevisePage() {
  const [topicIds] = useState(topicsWithPracticeProgress);
  const { data, loading } = useTopicData(topicIds);
  const [retries, setRetries] = useState({});
  const [open, setOpen] = useState({});

  // Snapshot of wrong questions when the page loads, so fixed ones stay visible until you leave
  const mistakes = useMemo(() => topicIds.flatMap(topicId => {
    const { attempts } = readPracticeProgress(topicId);
    return (data[topicId]?.practiceQuestions || [])
      .filter(q => attempts[q.id] !== undefined && attempts[q.id] !== q.correct)
      .map(q => ({ ...q, topicId, key: `${topicId}_${q.id}` }));
  }), [topicIds, data]);

  const retry = (item, idx) => {
    if (retries[item.key] !== undefined) return;
    writePracticeAttempt(item.topicId, item.id, idx);
    setRetries(r => ({ ...r, [item.key]: idx }));
    if (idx !== item.correct) setOpen(o => ({ ...o, [item.key]: true }));
  };

  const fixed = mistakes.filter(m => retries[m.key] === m.correct).length;

  return (
    <div className="topic-page">
      <div className="tp-header">
        <Link to="/dashboard" className="back-link">← Dashboard</Link>
        <h1>🔁 Revise My Mistakes</h1>
        <p className="tp-subtitle">
          {loading
            ? 'Loading your mistakes…'
            : mistakes.length === 0
              ? 'No wrong practice answers right now — nice work.'
              : `${mistakes.length} questions you got wrong · ${fixed} fixed this session. Getting one right updates that topic's progress.`}
        </p>
      </div>

      <div className="pq-list">
        {mistakes.map(item => {
          const pick = retries[item.key];
          const done = pick !== undefined;
          const status = !done ? '' : pick === item.correct ? 'correct' : 'wrong';
          return (
            <article key={item.key} className={`pq-card ${status}`}>
              <header className="pq-card-head">
                <span className="pq-qno">Q{item.id}</span>
                <Link to={`/topic/${item.topicId}`} className="pq-exam">{topicName(item.topicId)}</Link>
                {item.difficulty && <span className={`pq-diff ${item.difficulty.toLowerCase()}`}>{item.difficulty}</span>}
                {status && <span className={`pq-status ${status}`}>{status === 'correct' ? '✓ Fixed' : '✗ Still wrong'}</span>}
              </header>
              <div className="pq-question">{renderQuestion(item.question)}</div>
              <div className="pq-options">
                {item.options.map((opt, idx) => {
                  let cls = 'pq-option';
                  if (done && idx === item.correct) cls += ' correct';
                  else if (done && pick === idx) cls += ' wrong';
                  return (
                    <button key={idx} className={cls} onClick={() => retry(item, idx)} disabled={done}>
                      <span className="pq-letter">{String.fromCharCode(65 + idx)}</span>
                      <span className="pq-opt-text">{opt}</span>
                    </button>
                  );
                })}
              </div>
              <footer className="pq-card-foot">
                <button className="pq-btn ghost" onClick={() => setOpen(o => ({ ...o, [item.key]: !o[item.key] }))}>
                  {open[item.key] ? 'Hide solution ▲' : 'Show solution ▼'}
                </button>
              </footer>
              {open[item.key] && (
                <div className="pq-solution">
                  <div className="pq-solution-title">Solution</div>
                  <ol className="pq-steps">
                    {item.solution.split('\n').filter(s => s.trim()).map((s, i) => <li key={i}>{s}</li>)}
                  </ol>
                  <div className="pq-answer">
                    Answer: <strong>({String.fromCharCode(65 + item.correct)}) {item.answer}</strong>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}

export default RevisePage;
