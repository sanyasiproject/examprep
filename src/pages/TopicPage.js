import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import * as speedTimeDistanceData from '../data/speedTimeDistance';
import * as seriesReasoningData from '../data/seriesReasoning';
import { subjects } from '../data/subjects';
import './TopicPage.css';

const topicDataMap = {
  'speed-time-distance': speedTimeDistanceData,
  'series': seriesReasoningData,
};

const TABS = [
  { id: 'theory', label: 'Theory', icon: '📖' },
  { id: 'formulas', label: 'Formulas', icon: '📝' },
  { id: 'examples', label: 'Solved Examples', icon: '💡' },
  { id: 'easy-mcq', label: 'Easy & Medium MCQs', icon: '📋' },
  { id: 'mcq', label: 'Medium & Hard MCQs', icon: '🎯' },
];

function TopicPage() {
  const { topicId } = useParams();
  const data = topicDataMap[topicId] || {};
  const { theory = [], formulas = [], sampleQuestions = [], easyMcqQuestions = [], mcqQuestions = [] } = data;

  const allTopics = subjects.flatMap(s => s.topics.map(t => ({ ...t, subjectId: s.id, subjectName: s.name })));
  const topicMeta = allTopics.find(t => t.id === topicId);

  const [activeTab, setActiveTab] = useState('theory');
  const [expandedTheory, setExpandedTheory] = useState(0);
  const [expandedExample, setExpandedExample] = useState(null);
  const [mcqState, setMcqState] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [easyMcqState, setEasyMcqState] = useState({});
  const [showEasyResults, setShowEasyResults] = useState(false);

  const handleMcqSelect = (qId, optIndex, isEasy) => {
    const setter = isEasy ? setEasyMcqState : setMcqState;
    const state = isEasy ? easyMcqState : mcqState;
    if (state[qId]?.locked) return;
    setter(prev => ({ ...prev, [qId]: { selected: optIndex, locked: false } }));
  };

  const handleMcqSubmit = (qId, correctIndex, isEasy) => {
    const setter = isEasy ? setEasyMcqState : setMcqState;
    setter(prev => ({
      ...prev,
      [qId]: { ...prev[qId], locked: true, isCorrect: prev[qId]?.selected === correctIndex }
    }));
  };

  const handleSubmitAll = (isEasy) => {
    const questions = isEasy ? easyMcqQuestions : mcqQuestions;
    const state = isEasy ? easyMcqState : mcqState;
    const setter = isEasy ? setEasyMcqState : setMcqState;
    const setResults = isEasy ? setShowEasyResults : setShowResults;
    const newState = {};
    questions.forEach(q => {
      if (state[q.id]?.selected !== undefined) {
        newState[q.id] = {
          ...state[q.id],
          locked: true,
          isCorrect: state[q.id].selected === q.correct
        };
      }
    });
    setter(prev => ({ ...prev, ...newState }));
    setResults(true);
  };

  const handleReset = (isEasy) => {
    if (isEasy) {
      setEasyMcqState({});
      setShowEasyResults(false);
    } else {
      setMcqState({});
      setShowResults(false);
    }
  };

  const getScore = (isEasy) => {
    const state = isEasy ? easyMcqState : mcqState;
    const questions = isEasy ? easyMcqQuestions : mcqQuestions;
    const answered = Object.values(state).filter(v => v.locked);
    const correct = answered.filter(v => v.isCorrect);
    return { answered: answered.length, correct: correct.length, total: questions.length };
  };

  const getDifficultyColor = (d) => {
    switch(d) {
      case 'Easy': return '#22c55e';
      case 'Medium': return '#f59e0b';
      case 'Hard': return '#f97316';
      case 'Very Hard': return '#ef4444';
      default: return '#94a3b8';
    }
  };

  const renderContent = (text) => {
    return text.split('\n').map((line, i) => {
      let processed = line;
      processed = processed.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      if (line.startsWith('- ')) {
        return <li key={i} className="content-li" dangerouslySetInnerHTML={{ __html: processed.slice(2) }} />;
      }
      if (line.trim() === '') return <br key={i} />;
      return <p key={i} className="content-p" dangerouslySetInnerHTML={{ __html: processed }} />;
    });
  };

  return (
    <div className="topic-page">
      <div className="tp-header">
        <Link to={`/subjects/${topicMeta?.subjectId || 'mathematics'}`} className="back-link">← {topicMeta?.subjectName || 'Back'}</Link>
        <h1>{topicMeta?.icon || '📚'} {topicMeta?.name || 'Topic'}</h1>
        <p className="tp-subtitle">Complete coverage from basics to Mains-level problems</p>
      </div>

      <div className="tp-tabs">
        {TABS.map(tab => (
          <button
            key={tab.id}
            className={`tp-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="tab-icon">{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      <div className="tp-content">
        {activeTab === 'theory' && (
          <div className="theory-section">
            {theory.map((item, idx) => (
              <div
                key={idx}
                className={`theory-card ${expandedTheory === idx ? 'expanded' : ''}`}
              >
                <button
                  className="theory-header"
                  onClick={() => setExpandedTheory(expandedTheory === idx ? null : idx)}
                >
                  <span className="theory-num">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="theory-title">{item.title}</span>
                  <span className="theory-arrow">{expandedTheory === idx ? '▲' : '▼'}</span>
                </button>
                {expandedTheory === idx && (
                  <div className="theory-body">
                    {renderContent(item.content)}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'formulas' && (
          <div className="formulas-section">
            <div className="formula-grid">
              {formulas.map((f, idx) => (
                <div key={idx} className="formula-card">
                  <div className="formula-name">{f.name}</div>
                  <div className="formula-expr">{f.formula}</div>
                  <div className="formula-note">{f.note}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'examples' && (
          <div className="examples-section">
            {sampleQuestions.map((q, idx) => (
              <div key={q.id} className="example-card">
                <button
                  className="example-header"
                  onClick={() => setExpandedExample(expandedExample === idx ? null : idx)}
                >
                  <div className="example-info">
                    <span className="example-num">Q{idx + 1}</span>
                    <span
                      className="difficulty-badge"
                      style={{ background: getDifficultyColor(q.difficulty) + '20', color: getDifficultyColor(q.difficulty) }}
                    >
                      {q.difficulty}
                    </span>
                  </div>
                  <p className="example-question">{q.question}</p>
                  <span className="example-toggle">
                    {expandedExample === idx ? 'Hide Solution ▲' : 'Show Solution ▼'}
                  </span>
                </button>
                {expandedExample === idx && (
                  <div className="example-solution">
                    <div className="solution-label">Solution:</div>
                    {renderContent(q.solution)}
                    <div className="solution-answer">
                      Answer: {q.answer}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {(activeTab === 'easy-mcq' || activeTab === 'mcq') && (() => {
          const isEasy = activeTab === 'easy-mcq';
          const questions = isEasy ? easyMcqQuestions : mcqQuestions;
          const state = isEasy ? easyMcqState : mcqState;
          const resultsVisible = isEasy ? showEasyResults : showResults;
          const score = getScore(isEasy);

          return (
            <div className="mcq-section">
              {resultsVisible && (
                <div className="mcq-results">
                  <div className="results-header">
                    <h3>Results</h3>
                    <button className="btn-reset" onClick={() => handleReset(isEasy)}>Reset Quiz</button>
                  </div>
                  <div className="results-stats">
                    <div className="result-stat">
                      <span className="rs-value">{score.correct}</span>
                      <span className="rs-label">Correct</span>
                    </div>
                    <div className="result-stat">
                      <span className="rs-value">{score.answered - score.correct}</span>
                      <span className="rs-label">Incorrect</span>
                    </div>
                    <div className="result-stat">
                      <span className="rs-value">{score.total - score.answered}</span>
                      <span className="rs-label">Unanswered</span>
                    </div>
                    <div className="result-stat">
                      <span className="rs-value">
                        {score.answered > 0 ? Math.round((score.correct / score.answered) * 100) : 0}%
                      </span>
                      <span className="rs-label">Accuracy</span>
                    </div>
                  </div>
                </div>
              )}

              {questions.map((q, idx) => (
                <div key={q.id} className={`mcq-card ${state[q.id]?.locked ? (state[q.id].isCorrect ? 'correct' : 'incorrect') : ''}`}>
                  <div className="mcq-header">
                    <span className="mcq-num">Q{idx + 1}</span>
                    <span
                      className="difficulty-badge"
                      style={{ background: getDifficultyColor(q.difficulty) + '20', color: getDifficultyColor(q.difficulty) }}
                    >
                      {q.difficulty}
                    </span>
                  </div>
                  <p className="mcq-question">{q.question}</p>
                  <div className="mcq-options">
                    {q.options.map((opt, optIdx) => {
                      const qState = state[q.id];
                      let optClass = 'mcq-option';
                      if (qState?.selected === optIdx) optClass += ' selected';
                      if (qState?.locked) {
                        if (optIdx === q.correct) optClass += ' correct-answer';
                        else if (qState.selected === optIdx) optClass += ' wrong-answer';
                      }

                      return (
                        <button
                          key={optIdx}
                          className={optClass}
                          onClick={() => handleMcqSelect(q.id, optIdx, isEasy)}
                          disabled={qState?.locked}
                        >
                          <span className="opt-letter">{String.fromCharCode(65 + optIdx)}</span>
                          <span className="opt-text">{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                  {!state[q.id]?.locked && state[q.id]?.selected !== undefined && (
                    <button
                      className="btn-check"
                      onClick={() => handleMcqSubmit(q.id, q.correct, isEasy)}
                    >
                      Check Answer
                    </button>
                  )}
                  {state[q.id]?.locked && (
                    <div className={`mcq-explanation ${state[q.id].isCorrect ? 'correct' : 'incorrect'}`}>
                      <div className="explanation-header">
                        {state[q.id].isCorrect ? '✅ Correct!' : '❌ Incorrect'}
                      </div>
                      <div className="explanation-body">
                        {renderContent(q.explanation)}
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {!resultsVisible && (
                <div className="mcq-actions">
                  <button className="btn btn-primary" onClick={() => handleSubmitAll(isEasy)}>Submit All</button>
                  <button className="btn btn-secondary" onClick={() => handleReset(isEasy)}>Reset</button>
                </div>
              )}
            </div>
          );
        })()}
      </div>
    </div>
  );
}

export default TopicPage;
