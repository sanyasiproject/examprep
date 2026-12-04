import React, { useState, useEffect, useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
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
import * as simpleCompoundInterestData from '../data/simpleCompoundInterest';
import * as percentageData from '../data/percentage';
import * as profitLossData from '../data/profitLoss';
import * as timeWorkData from '../data/timeWork';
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
import { subjects } from '../data/subjects';
import PracticeQuestions from '../components/PracticeQuestions';
import { usePracticeProgress } from '../utils/usePracticeProgress';
import './TopicPage.css';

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
  'simple-compound-interest': simpleCompoundInterestData,
  'percentage': percentageData,
  'profit-loss': profitLossData,
  'time-work': timeWorkData,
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
};

const FAVORITES_KEY = 'examprep_favorites';

function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');
  } catch { return []; }
}

function saveFavorites(favs) {
  if (favs.length === 0) {
    localStorage.removeItem(FAVORITES_KEY);
  } else {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favs));
  }
}

function TopicPage() {
  const { topicId } = useParams();
  const data = topicDataMap[topicId] || {};
  const { theory = [], formulas = [], wordList = [], sampleQuestions = [], practiceQuestions = [], easyMcqQuestions = [], mcqQuestions = [] } = data;

  const isVocab = topicId === 'vocabulary';

  const practiceProgress = usePracticeProgress(topicId);
  const solvedSet = new Set(practiceProgress.solved);
  const unsolvedPractice = practiceQuestions.filter(q => !solvedSet.has(q.id));
  const solvedPractice = practiceQuestions.filter(q => solvedSet.has(q.id));

  const allTopics = subjects.flatMap(s => s.topics.map(t => ({ ...t, subjectId: s.id, subjectName: s.name })));
  const topicMeta = allTopics.find(t => t.id === topicId);

  const tabs = [
    { id: 'theory', label: 'Theory', icon: '📖' },
    isVocab
      ? { id: 'wordlist', label: 'Word List', icon: '📖' }
      : { id: 'formulas', label: 'Formulas', icon: '📝' },
    { id: 'examples', label: 'Solved Examples', icon: '💡' },
    practiceQuestions.length > 0 && { id: 'practice', label: `Practice Questions (${unsolvedPractice.length})`, icon: '🧮' },
    practiceQuestions.length > 0 && { id: 'solved', label: `Solved (${solvedPractice.length})`, icon: '✅' },
    easyMcqQuestions.length > 0 && { id: 'easy-mcq', label: 'Easy & Medium MCQs', icon: '📋' },
    mcqQuestions.length > 0 && { id: 'mcq', label: 'Medium & Hard MCQs', icon: '🎯' },
  ].filter(Boolean);

  const [activeTab, setActiveTab] = useState('theory');
  const [expandedTheory, setExpandedTheory] = useState(0);
  const [expandedExample, setExpandedExample] = useState(null);
  const [mcqState, setMcqState] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [easyMcqState, setEasyMcqState] = useState({});
  const [showEasyResults, setShowEasyResults] = useState(false);
  const [favorites, setFavorites] = useState(getFavorites);
  const [wordSearch, setWordSearch] = useState('');
  const [wordDiffFilter, setWordDiffFilter] = useState('all');

  useEffect(() => {
    setActiveTab('theory');
    setMcqState({});
    setEasyMcqState({});
    setShowResults(false);
    setShowEasyResults(false);
  }, [topicId]);

  const toggleFavorite = useCallback((qId, section) => {
    const key = `${topicId}_${section}_${qId}`;
    setFavorites(prev => {
      const idx = prev.indexOf(key);
      const updated = idx >= 0 ? prev.filter(k => k !== key) : [...prev, key];
      saveFavorites(updated);
      return updated;
    });
  }, [topicId]);

  const isFavorited = (qId, section) => {
    return favorites.includes(`${topicId}_${section}_${qId}`);
  };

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
      case 'Very Hard': case 'Advanced': return '#ef4444';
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

  const filteredWords = wordList.filter(w => {
    const matchSearch = !wordSearch || w.word.toLowerCase().includes(wordSearch.toLowerCase()) || w.meaning.toLowerCase().includes(wordSearch.toLowerCase());
    const matchDiff = wordDiffFilter === 'all' || w.difficulty === wordDiffFilter;
    return matchSearch && matchDiff;
  });

  return (
    <div className="topic-page">
      <div className="tp-header">
        <Link to={`/subjects/${topicMeta?.subjectId || 'mathematics'}`} className="back-link">← {topicMeta?.subjectName || 'Back'}</Link>
        <h1>{topicMeta?.icon || '📚'} {topicMeta?.name || 'Topic'}</h1>
        <p className="tp-subtitle">Complete coverage from basics to Mains-level problems</p>
      </div>

      <div className="tp-tabs">
        {tabs.map(tab => (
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

        {activeTab === 'wordlist' && (
          <div className="wordlist-section">
            <div className="wordlist-toolbar">
              <input
                type="text"
                className="wordlist-search"
                placeholder="Search words..."
                value={wordSearch}
                onChange={e => setWordSearch(e.target.value)}
              />
              <div className="wordlist-filters">
                {['all', 'Easy', 'Medium', 'Hard', 'Advanced'].map(d => (
                  <button
                    key={d}
                    className={`fav-filter-btn ${wordDiffFilter === d ? 'active' : ''}`}
                    onClick={() => setWordDiffFilter(d)}
                  >
                    {d === 'all' ? `All (${wordList.length})` : d}
                  </button>
                ))}
              </div>
            </div>
            <p className="wordlist-count">Showing {filteredWords.length} of {wordList.length} words</p>
            <div className="wordlist-grid">
              {filteredWords.map((w, idx) => (
                <div key={idx} className="word-card">
                  <div className="word-header">
                    <span className="word-title">{w.word}</span>
                    <span
                      className="difficulty-badge"
                      style={{ background: getDifficultyColor(w.difficulty) + '20', color: getDifficultyColor(w.difficulty) }}
                    >
                      {w.difficulty}
                    </span>
                  </div>
                  <div className="word-meaning">{w.meaning}</div>
                  {w.example && <div className="word-example">"{w.example}"</div>}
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

        {activeTab === 'solved' && (
          <PracticeQuestions
            key={`${topicId}-solved`}
            questions={solvedPractice}
            progress={practiceProgress}
            mode="solved"
            emptyText="Nothing here yet. In Practice Questions, answer questions and use “Move to Solved”, “Move correct to Solved” or “Move all attempted to Solved”."
          />
        )}

        {activeTab === 'practice' && (
          <PracticeQuestions
            key={topicId}
            questions={unsolvedPractice}
            progress={practiceProgress}
            mode="practice"
            emptyText="All practice questions are in Solved. Use “Back to Practice” there to try them again."
          />
        )}

        {(activeTab === 'easy-mcq' || activeTab === 'mcq') && (() => {
          const isEasy = activeTab === 'easy-mcq';
          const section = isEasy ? 'easy' : 'hard';
          const questions = isEasy ? easyMcqQuestions : mcqQuestions;
          const state = isEasy ? easyMcqState : mcqState;
          const resultsVisible = isEasy ? showEasyResults : showResults;
          const score = getScore(isEasy);

          return (
            <div className="mcq-section">
              <div className="mcq-live-score">
                <div className="live-score-stats">
                  <div className="live-stat">
                    <span className="live-stat-value correct-text">{score.correct}</span>
                    <span className="live-stat-label">Correct</span>
                  </div>
                  <div className="live-stat">
                    <span className="live-stat-value incorrect-text">{score.answered - score.correct}</span>
                    <span className="live-stat-label">Wrong</span>
                  </div>
                  <div className="live-stat">
                    <span className="live-stat-value">{score.total - score.answered}</span>
                    <span className="live-stat-label">Remaining</span>
                  </div>
                  {score.answered > 0 && (
                    <div className="live-stat">
                      <span className="live-stat-value">{Math.round((score.correct / score.answered) * 100)}%</span>
                      <span className="live-stat-label">Accuracy</span>
                    </div>
                  )}
                </div>
                {score.answered > 0 && (
                  <div className="live-progress-bar">
                    <div className="live-progress-correct" style={{ width: `${(score.correct / score.total) * 100}%` }} />
                    <div className="live-progress-wrong" style={{ width: `${((score.answered - score.correct) / score.total) * 100}%` }} />
                  </div>
                )}
              </div>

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
                    <button
                      className={`fav-btn ${isFavorited(q.id, section) ? 'active' : ''}`}
                      onClick={() => toggleFavorite(q.id, section)}
                      title={isFavorited(q.id, section) ? 'Remove from favorites' : 'Add to favorites'}
                    >
                      {isFavorited(q.id, section) ? '♥' : '♡'}
                    </button>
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
