import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { subjects } from '../data/subjects';
import { useTopicData } from '../utils/useTopicData';
import { readPracticeProgress, topicsWithPracticeProgress } from '../utils/practiceStorage';

const topicName = (id) => subjects.flatMap(s => s.topics).find(t => t.id === id)?.name || id;

// Dashboard tab: practice progress per topic, from saved attempts and the topic data
function PracticeStats() {
  const [topicIds] = useState(topicsWithPracticeProgress);
  const { data, loading } = useTopicData(topicIds);

  if (topicIds.length === 0) {
    return (
      <div className="db-empty">
        No practice yet. Open a topic&apos;s <strong>Practice Questions</strong> tab, e.g. <Link to="/topic/percentage">Percentage</Link>.
      </div>
    );
  }
  if (loading) return <div className="db-empty">Loading practice progress…</div>;

  const rows = topicIds.map(id => {
    const questions = data[id]?.practiceQuestions || [];
    const { attempts, solved } = readPracticeProgress(id);
    let correct = 0;
    let wrong = 0;
    questions.forEach(q => {
      if (attempts[q.id] === undefined) return;
      if (attempts[q.id] === q.correct) correct++; else wrong++;
    });
    const attempted = correct + wrong;
    return {
      id,
      total: questions.length,
      attempted,
      correct,
      wrong,
      solved: solved.length,
      accuracy: attempted ? Math.round((correct / attempted) * 100) : 0,
    };
  }).filter(r => r.total > 0).sort((a, b) => b.attempted - a.attempted);

  const sum = (k) => rows.reduce((s, r) => s + r[k], 0);
  const totalAttempted = sum('attempted');
  const totalCorrect = sum('correct');

  return (
    <>
      <div className="db-stat-grid">
        <div className="db-stat-card">
          <div className="db-stat-value primary">{totalAttempted}</div>
          <div className="db-stat-label">Practice Attempted</div>
        </div>
        <div className="db-stat-card">
          <div className="db-stat-value correct">{totalCorrect}</div>
          <div className="db-stat-label">Correct</div>
        </div>
        <div className="db-stat-card">
          <div className="db-stat-value wrong">{sum('wrong')}</div>
          <div className="db-stat-label">Wrong</div>
        </div>
        <div className="db-stat-card">
          <div className="db-stat-value accent">{totalAttempted ? Math.round((totalCorrect / totalAttempted) * 100) : 0}%</div>
          <div className="db-stat-label">Accuracy</div>
        </div>
        <div className="db-stat-card">
          <div className="db-stat-value time">{sum('solved')}</div>
          <div className="db-stat-label">Moved to Solved</div>
        </div>
      </div>

      {sum('wrong') > 0 && (
        <Link to="/revise" className="db-revise-link">🔁 Revise my mistakes ({sum('wrong')}) →</Link>
      )}

      <div className="db-section">
        <h2>By Topic</h2>
        <div className="db-practice-table-wrap">
          <table className="db-practice-table">
            <thead>
              <tr>
                <th>Topic</th>
                <th>Attempted</th>
                <th>Correct</th>
                <th>Wrong</th>
                <th>Accuracy</th>
                <th>Solved</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(r => (
                <tr key={r.id}>
                  <td><Link to={`/topic/${r.id}`}>{topicName(r.id)}</Link></td>
                  <td>{r.attempted} / {r.total}</td>
                  <td className="correct">{r.correct}</td>
                  <td className="wrong">{r.wrong}</td>
                  <td>
                    <span className={`db-acc ${r.accuracy >= 70 ? 'good' : r.accuracy >= 40 ? 'mid' : 'weak'}`}>
                      {r.attempted ? `${r.accuracy}%` : '—'}
                    </span>
                  </td>
                  <td>{r.solved}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default PracticeStats;
