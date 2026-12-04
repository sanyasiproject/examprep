import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { subjects } from '../data/subjects';
import * as speedTimeDistanceData from '../data/speedTimeDistance';
import * as seriesReasoningData from '../data/seriesReasoning';
import * as bloodRelationsData from '../data/bloodRelations';
import * as codingDecodingData from '../data/codingDecoding';
import * as syllogismData from '../data/syllogism';
import * as inequalityData from '../data/inequality';
import * as directionSenseData from '../data/directionSense';
import * as puzzlesData from '../data/puzzles';
import * as seatingArrangementData from '../data/seatingArrangement';
import * as vocabularyData from '../data/vocabulary';
import * as readingComprehensionData from '../data/readingComprehension';
import * as grammarData from '../data/grammar';
import * as sentenceCorrectionData from '../data/sentenceCorrection';
import * as paraJumblesData from '../data/paraJumbles';
import * as clozeTestData from '../data/clozeTest';
import * as currentAffairsData from '../data/currentAffairs';
import * as indianHistoryData from '../data/indianHistory';
import * as geographyData from '../data/geography';
import * as indianPolityData from '../data/indianPolity';
import * as economyData from '../data/economy';
import * as scienceData from '../data/science';
import * as ratioAndProportionData from '../data/ratioAndProportion';
import * as mixturesAlligationsData from '../data/mixturesAlligations';
import * as probabilityData from '../data/probability';
import * as permutationCombinationData from '../data/permutationCombination';
import * as pipesCisternsData from '../data/pipesCisterns';
import * as numberSystemData from '../data/numberSystem';
import * as dataInterpretationData from '../data/dataInterpretation';
import * as trigonometryData from '../data/trigonometry';
import * as algebraData from '../data/algebra';
import * as geometryData from '../data/geometry';
import * as partnershipData from '../data/partnership';
import * as agesData from '../data/ages';
import * as averageData from '../data/average';
import * as simpleCompoundInterestData from '../data/simpleCompoundInterest';
import * as percentageData from '../data/percentage';
import * as profitLossData from '../data/profitLoss';
import * as timeWorkData from '../data/timeWork';
import './DashboardPage.css';

const topicDataMap = {
  'speed-time-distance': speedTimeDistanceData,
  'series': seriesReasoningData,
  'blood-relations': bloodRelationsData,
  'coding-decoding': codingDecodingData,
  'syllogism': syllogismData,
  'inequality': inequalityData,
  'direction-sense': directionSenseData,
  'puzzles': puzzlesData,
  'seating-arrangement': seatingArrangementData,
  'vocabulary': vocabularyData,
  'reading-comprehension': readingComprehensionData,
  'grammar': grammarData,
  'sentence-correction': sentenceCorrectionData,
  'para-jumbles': paraJumblesData,
  'cloze-test': clozeTestData,
  'current-affairs': currentAffairsData,
  'indian-history': indianHistoryData,
  'geography': geographyData,
  'indian-polity': indianPolityData,
  'economy': economyData,
  'science': scienceData,
  'ratio-proportion': ratioAndProportionData,
  'mixtures-alligations': mixturesAlligationsData,
  'probability': probabilityData,
  'permutation-combination': permutationCombinationData,
  'pipes-cisterns': pipesCisternsData,
  'number-system': numberSystemData,
  'data-interpretation': dataInterpretationData,
  'trigonometry': trigonometryData,
  'algebra': algebraData,
  'geometry': geometryData,
  'partnership': partnershipData,
  'ages': agesData,
  'average': averageData,
  'simple-compound-interest': simpleCompoundInterestData,
  'percentage': percentageData,
  'profit-loss': profitLossData,
  'time-work': timeWorkData,
};

function getHistory() {
  try { return JSON.parse(localStorage.getItem('examprep_test_history') || '[]'); }
  catch { return []; }
}

function getWrongKeys() {
  try { return JSON.parse(localStorage.getItem('examprep_wrong_answers') || '[]'); }
  catch { return []; }
}

function parseKey(key) {
  const lastUnderscore = key.lastIndexOf('_');
  const beforeLast = key.substring(0, lastUnderscore);
  const qId = parseInt(key.substring(lastUnderscore + 1), 10);
  const sectionUnderscore = beforeLast.lastIndexOf('_');
  const topicId = beforeLast.substring(0, sectionUnderscore);
  const section = beforeLast.substring(sectionUnderscore + 1);
  return { topicId, section, qId };
}

function lookupQuestion(key) {
  const { topicId, section, qId } = parseKey(key);
  const data = topicDataMap[topicId];
  if (!data) return null;
  const questions = section === 'easy' ? data.easyMcqQuestions : data.mcqQuestions;
  if (!questions) return null;
  const q = questions.find(q => q.id === qId);
  if (!q) return null;
  return { ...q, topicId, section, key };
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

const getTopicName = (id) => {
  const allTopics = subjects.flatMap(s => s.topics);
  const t = allTopics.find(t => t.id === id);
  return t ? t.name : id.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ');
};

const getDifficultyColor = (d) => {
  switch (d) {
    case 'Easy': return '#22c55e';
    case 'Medium': return '#f59e0b';
    case 'Hard': return '#f97316';
    case 'Very Hard': return '#ef4444';
    default: return '#94a3b8';
  }
};

function DashboardPage() {
  const [tab, setTab] = useState('overview');
  const [history] = useState(getHistory);
  const [wrongKeys, setWrongKeys] = useState(getWrongKeys);
  const [wrongFilter, setWrongFilter] = useState('all');
  const [mcqState, setMcqState] = useState({});

  const totalTests = history.length;
  const totalQ = history.reduce((s, h) => s + h.totalQ, 0);
  const totalCorrect = history.reduce((s, h) => s + h.correct, 0);
  const avgAccuracy = totalTests > 0 ? Math.round(history.reduce((s, h) => s + h.accuracy, 0) / totalTests) : 0;
  const avgTime = totalTests > 0 ? Math.round(history.reduce((s, h) => s + h.timeTaken, 0) / totalTests) : 0;

  const topicPerformance = {};
  history.forEach(h => {
    (h.topics || []).forEach(tid => {
      if (!topicPerformance[tid]) topicPerformance[tid] = { tests: 0, totalAcc: 0 };
      topicPerformance[tid].tests++;
      topicPerformance[tid].totalAcc += h.accuracy;
    });
  });

  const weakTopics = Object.entries(topicPerformance)
    .map(([tid, data]) => ({ tid, avgAcc: Math.round(data.totalAcc / data.tests), tests: data.tests }))
    .sort((a, b) => a.avgAcc - b.avgAcc);

  const wrongQuestions = wrongKeys.map(lookupQuestion).filter(Boolean);
  const wrongTopics = [...new Set(wrongQuestions.map(q => q.topicId))];
  const filteredWrong = wrongFilter === 'all' ? wrongQuestions : wrongQuestions.filter(q => q.topicId === wrongFilter);

  const removeWrong = (key) => {
    const updated = wrongKeys.filter(k => k !== key);
    if (updated.length === 0) localStorage.removeItem('examprep_wrong_answers');
    else localStorage.setItem('examprep_wrong_answers', JSON.stringify(updated));
    setWrongKeys(updated);
  };

  const clearAllWrong = () => {
    localStorage.removeItem('examprep_wrong_answers');
    setWrongKeys([]);
    setMcqState({});
  };

  const clearHistory = () => {
    localStorage.removeItem('examprep_test_history');
    window.location.reload();
  };

  const handleSelect = (key, optIndex) => {
    if (mcqState[key]?.locked) return;
    setMcqState(prev => ({ ...prev, [key]: { selected: optIndex, locked: false } }));
  };

  const handleSubmit = (key, correctIndex) => {
    const isCorrect = mcqState[key]?.selected === correctIndex;
    setMcqState(prev => ({ ...prev, [key]: { ...prev[key], locked: true, isCorrect } }));
    if (isCorrect) removeWrong(key);
  };

  const renderContent = (text) => {
    if (!text) return null;
    return text.split('\n').map((line, i) => {
      let processed = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      if (line.startsWith('- ')) return <li key={i} dangerouslySetInnerHTML={{ __html: processed.slice(2) }} />;
      if (line.trim() === '') return <br key={i} />;
      return <p key={i} dangerouslySetInnerHTML={{ __html: processed }} />;
    });
  };

  return (
    <div className="dashboard-page">
      <div className="tp-header">
        <Link to="/" className="back-link">&larr; Home</Link>
        <h1>Dashboard</h1>
        <p className="tp-subtitle">Your performance overview and revision</p>
      </div>

      <div className="db-tabs">
        <button className={`db-tab ${tab === 'overview' ? 'active' : ''}`} onClick={() => setTab('overview')}>
          Overview
        </button>
        <button className={`db-tab ${tab === 'history' ? 'active' : ''}`} onClick={() => setTab('history')}>
          Test History ({totalTests})
        </button>
        <button className={`db-tab ${tab === 'wrong' ? 'active' : ''}`} onClick={() => setTab('wrong')}>
          Wrong Answers ({wrongKeys.length})
        </button>
      </div>

      {tab === 'overview' && (
        <>
          {totalTests === 0 ? (
            <div className="db-empty">
              <p>No tests taken yet. Take a <Link to="/mock-test">Mock Test</Link> to see your stats here.</p>
            </div>
          ) : (
            <>
              <div className="db-stat-grid">
                <div className="db-stat-card">
                  <div className="db-stat-value primary">{totalTests}</div>
                  <div className="db-stat-label">Tests Taken</div>
                </div>
                <div className="db-stat-card">
                  <div className="db-stat-value">{totalQ}</div>
                  <div className="db-stat-label">Questions Attempted</div>
                </div>
                <div className="db-stat-card">
                  <div className="db-stat-value correct">{totalCorrect}</div>
                  <div className="db-stat-label">Correct</div>
                </div>
                <div className="db-stat-card">
                  <div className="db-stat-value wrong">{wrongKeys.length}</div>
                  <div className="db-stat-label">Wrong (To Review)</div>
                </div>
                <div className="db-stat-card">
                  <div className="db-stat-value accent">{avgAccuracy}%</div>
                  <div className="db-stat-label">Avg Accuracy</div>
                </div>
                <div className="db-stat-card">
                  <div className="db-stat-value time">{formatTime(avgTime)}</div>
                  <div className="db-stat-label">Avg Time</div>
                </div>
              </div>

              {weakTopics.length > 0 && (
                <div className="db-section">
                  <h2>Topic Performance</h2>
                  <div className="db-topic-bars">
                    {weakTopics.map(({ tid, avgAcc, tests }) => (
                      <div key={tid} className="db-topic-row">
                        <span className="db-topic-name">{getTopicName(tid)}</span>
                        <div className="db-bar-track">
                          <div
                            className={`db-bar-fill ${avgAcc >= 70 ? 'good' : avgAcc >= 40 ? 'mid' : 'weak'}`}
                            style={{ width: `${avgAcc}%` }}
                          />
                        </div>
                        <span className="db-topic-acc">{avgAcc}%</span>
                        <span className="db-topic-tests">({tests})</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </>
      )}

      {tab === 'history' && (
        <>
          {history.length === 0 ? (
            <div className="db-empty"><p>No test history yet.</p></div>
          ) : (
            <>
              <div className="db-history-list">
                {[...history].reverse().map((h, i) => (
                  <div key={i} className="db-history-card">
                    <div className="db-history-top">
                      <span className="db-history-date">{new Date(h.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                      <span className="db-history-time">{new Date(h.date).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                    <div className="db-history-stats">
                      <span><strong>{h.correct}</strong>/{h.totalQ} correct</span>
                      <span className="db-history-acc">{h.accuracy}%</span>
                      <span>{formatTime(h.timeTaken)}</span>
                    </div>
                    <div className="db-history-topics">
                      {(h.topics || []).map(tid => (
                        <span key={tid} className="db-history-topic-chip">{getTopicName(tid)}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <button className="db-clear-btn" onClick={clearHistory}>Clear All History</button>
            </>
          )}
        </>
      )}

      {tab === 'wrong' && (
        <>
          {wrongQuestions.length === 0 ? (
            <div className="db-empty">
              <p>No wrong answers recorded. Get some questions wrong in a <Link to="/mock-test">Mock Test</Link> to review them here.</p>
            </div>
          ) : (
            <>
              <div className="fav-toolbar">
                <div className="fav-filters">
                  <button className={`fav-filter-btn ${wrongFilter === 'all' ? 'active' : ''}`} onClick={() => setWrongFilter('all')}>
                    All ({wrongQuestions.length})
                  </button>
                  {wrongTopics.map(t => {
                    const count = wrongQuestions.filter(q => q.topicId === t).length;
                    return (
                      <button key={t} className={`fav-filter-btn ${wrongFilter === t ? 'active' : ''}`} onClick={() => setWrongFilter(t)}>
                        {getTopicName(t)} ({count})
                      </button>
                    );
                  })}
                </div>
                <button className="btn-remove-all" onClick={clearAllWrong}>Clear All</button>
              </div>

              {filteredWrong.map(q => {
                const qState = mcqState[q.key];
                return (
                  <div key={q.key} className={`mcq-card ${qState?.locked ? (qState.isCorrect ? 'correct' : 'incorrect') : ''}`}>
                    <div className="mcq-header">
                      <span className="fav-topic-badge">{getTopicName(q.topicId)}</span>
                      <span className="difficulty-badge" style={{ background: getDifficultyColor(q.difficulty) + '20', color: getDifficultyColor(q.difficulty) }}>
                        {q.difficulty}
                      </span>
                    </div>
                    <p className="mcq-question">{q.question}</p>
                    <div className="mcq-options">
                      {q.options.map((opt, i) => {
                        let optClass = 'mcq-option';
                        if (qState?.selected === i) optClass += ' selected';
                        if (qState?.locked) {
                          if (i === q.correct) optClass += ' correct-answer';
                          else if (qState.selected === i) optClass += ' wrong-answer';
                        }
                        return (
                          <button key={i} className={optClass} onClick={() => handleSelect(q.key, i)} disabled={qState?.locked}>
                            <span className="opt-letter">{String.fromCharCode(65 + i)}</span>
                            <span className="opt-text">{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                    {!qState?.locked && qState?.selected !== undefined && (
                      <button className="btn-check" onClick={() => handleSubmit(q.key, q.correct)}>Check Answer</button>
                    )}
                    {qState?.locked && (
                      <div className={`mcq-explanation ${qState.isCorrect ? 'correct' : 'incorrect'}`}>
                        <div className="explanation-header">{qState.isCorrect ? 'Correct! Removed from wrong answers.' : 'Still incorrect'}</div>
                        <div className="explanation-body">{renderContent(q.explanation)}</div>
                      </div>
                    )}
                  </div>
                );
              })}
            </>
          )}
        </>
      )}
    </div>
  );
}

export default DashboardPage;
