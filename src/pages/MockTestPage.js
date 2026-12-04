import React, { useState, useEffect, useRef, useCallback } from 'react';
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
import './MockTestPage.css';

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

// Topics that have at least one MCQ
const hasMcqs = t => t.available && (topicDataMap[t.id]?.easyMcqQuestions?.length || topicDataMap[t.id]?.mcqQuestions?.length) > 0;

const availableTopics = subjects
  .flatMap(s => s.topics)
  .filter(t => hasMcqs(t));

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

const QUESTION_COUNTS = [10, 20, 30, 50, 75, 100];
const TIMER_OPTIONS = [5, 10, 15, 20, 30, 45, 60, 90, 120];

function MockTestPage() {
  const [phase, setPhase] = useState('setup');
  const [selectedTopics, setSelectedTopics] = useState([]);
  const [questionCount, setQuestionCount] = useState(20);
  const [customCount, setCustomCount] = useState('');
  const [timerMinutes, setTimerMinutes] = useState(15);
  const [customTimer, setCustomTimer] = useState('');
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [currentQ, setCurrentQ] = useState(0);
  const [startTime, setStartTime] = useState(null);
  const [timeTaken, setTimeTaken] = useState(0);
  const timerRef = useRef(null);

  const submitTest = useCallback(() => {
    clearInterval(timerRef.current);
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    setTimeTaken(elapsed);
    setPhase('result');

    const correct = questions.filter((q, i) => answers[i] === q.correct).length;
    const attempted = Object.keys(answers).length;
    const wrong = attempted - correct;

    const record = {
      date: new Date().toISOString(),
      totalQ: questions.length,
      attempted,
      correct,
      wrong,
      skipped: questions.length - attempted,
      accuracy: attempted > 0 ? Math.round((correct / attempted) * 100) : 0,
      timeTaken: elapsed,
      topics: [...new Set(questions.map(q => q.topicId))],
    };
    try {
      const history = JSON.parse(localStorage.getItem('examprep_test_history') || '[]');
      history.push(record);
      localStorage.setItem('examprep_test_history', JSON.stringify(history));
    } catch {}

    const wrongKeys = [];
    questions.forEach((q, i) => {
      if (answers[i] !== undefined && answers[i] !== q.correct) {
        wrongKeys.push(`${q.topicId}_${q.difficulty === 'Easy' || q.difficulty === 'Medium' ? 'easy' : 'hard'}_${q.id}`);
      }
    });
    if (wrongKeys.length > 0) {
      try {
        const existing = JSON.parse(localStorage.getItem('examprep_wrong_answers') || '[]');
        const merged = [...new Set([...existing, ...wrongKeys])];
        localStorage.setItem('examprep_wrong_answers', JSON.stringify(merged));
      } catch {}
    }
  }, [startTime, questions, answers]);

  useEffect(() => {
    if (phase !== 'test') return;
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          submitTest();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [phase, submitTest]);

  const questionsLen = questions.length;
  const handleKeyDown = useCallback((e) => {
    if (phase !== 'test') return;
    const key = e.key.toLowerCase();
    if (['a', 'b', 'c', 'd'].includes(key)) {
      e.preventDefault();
      selectAnswer(currentQ, key.charCodeAt(0) - 97);
    } else if (key === 'arrowleft' || key === 'arrowup') {
      e.preventDefault();
      setCurrentQ(prev => Math.max(0, prev - 1));
    } else if (key === 'arrowright' || key === 'arrowdown') {
      e.preventDefault();
      setCurrentQ(prev => Math.min(questionsLen - 1, prev + 1));
    }
  }, [phase, currentQ, questionsLen]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const toggleTopic = (id) => {
    setSelectedTopics(prev =>
      prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]
    );
  };

  const selectAllTopics = () => {
    if (selectedTopics.length === availableTopics.length) {
      setSelectedTopics([]);
    } else {
      setSelectedTopics(availableTopics.map(t => t.id));
    }
  };

  const startTest = () => {
    if (selectedTopics.length === 0) return;

    let pool = [];
    selectedTopics.forEach(topicId => {
      const data = topicDataMap[topicId];
      if (!data) return;
      const easy = (data.easyMcqQuestions || []).map(q => ({ ...q, topicId }));
      const hard = (data.mcqQuestions || []).map(q => ({ ...q, topicId }));
      pool.push(...easy, ...hard);
    });

    const shuffled = shuffle(pool).slice(0, questionCount);
    setQuestions(shuffled);
    setAnswers({});
    setCurrentQ(0);
    setTimeLeft(timerMinutes * 60);
    setStartTime(Date.now());
    setPhase('test');
  };

  const selectAnswer = (qIdx, optIdx) => {
    setAnswers(prev => ({ ...prev, [qIdx]: optIdx }));
  };

  const getTopicName = (topicId) => {
    const t = availableTopics.find(t => t.id === topicId);
    return t ? t.name : topicId;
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

  const renderContent = (text) => {
    if (!text) return null;
    return text.split('\n').map((line, i) => {
      let processed = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      if (line.startsWith('- ')) return <li key={i} dangerouslySetInnerHTML={{ __html: processed.slice(2) }} />;
      if (line.trim() === '') return <br key={i} />;
      return <p key={i} dangerouslySetInnerHTML={{ __html: processed }} />;
    });
  };

  if (phase === 'setup') {
    const maxQ = selectedTopics.reduce((sum, id) => {
      const data = topicDataMap[id];
      return sum + (data?.easyMcqQuestions?.length || 0) + (data?.mcqQuestions?.length || 0);
    }, 0);

    return (
      <div className="mock-test-page">
        <div className="tp-header">
          <Link to="/subjects" className="back-link">&larr; Subjects</Link>
          <h1>Mock Test</h1>
          <p className="tp-subtitle">Configure your test and start practicing</p>
        </div>

        <div className="mt-setup-section">
          <div className="mt-setup-label">
            <span>Select Topics</span>
            <button className="mt-select-all" onClick={selectAllTopics}>
              {selectedTopics.length === availableTopics.length ? 'Deselect All' : 'Select All'}
            </button>
          </div>
          <div className="mt-topic-groups">
            {subjects.filter(s => s.topics.some(t => hasMcqs(t))).map(subject => (
              <div key={subject.id} className="mt-subject-group">
                <div className="mt-subject-header">
                  <span className="mt-subject-icon" style={{ background: subject.color + '20', color: subject.color }}>{subject.icon}</span>
                  <span className="mt-subject-name">{subject.name}</span>
                  <button
                    className="mt-subject-toggle"
                    onClick={() => {
                      const ids = subject.topics.filter(t => hasMcqs(t)).map(t => t.id);
                      const allSelected = ids.every(id => selectedTopics.includes(id));
                      if (allSelected) {
                        setSelectedTopics(prev => prev.filter(id => !ids.includes(id)));
                      } else {
                        setSelectedTopics(prev => [...new Set([...prev, ...ids])]);
                      }
                    }}
                  >
                    {subject.topics.filter(t => hasMcqs(t)).every(t => selectedTopics.includes(t.id)) ? 'Deselect' : 'Select All'}
                  </button>
                </div>
                <div className="mt-topic-grid">
                  {subject.topics.filter(t => hasMcqs(t)).map(topic => (
                    <button
                      key={topic.id}
                      className={`mt-topic-chip ${selectedTopics.includes(topic.id) ? 'selected' : ''}`}
                      onClick={() => toggleTopic(topic.id)}
                    >
                      <span className="mt-topic-icon">{topic.icon}</span>
                      <span>{topic.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          {selectedTopics.length > 0 && (
            <p className="mt-pool-info">{maxQ} questions available from selected topics</p>
          )}
        </div>

        <div className="mt-setup-section">
          <div className="mt-setup-label">Number of Questions</div>
          <div className="mt-option-row">
            {QUESTION_COUNTS.map(n => (
              <button
                key={n}
                className={`mt-option-btn ${questionCount === n && !customCount ? 'selected' : ''} ${n > maxQ && selectedTopics.length > 0 ? 'disabled' : ''}`}
                onClick={() => { if (n <= maxQ || selectedTopics.length === 0) { setQuestionCount(n); setCustomCount(''); } }}
              >
                {n}
              </button>
            ))}
            <input
              type="number"
              className={`mt-custom-input ${customCount ? 'active' : ''}`}
              placeholder="Custom"
              value={customCount}
              min={1}
              max={maxQ || 500}
              onChange={(e) => {
                const v = e.target.value;
                setCustomCount(v);
                const num = parseInt(v, 10);
                if (num > 0) setQuestionCount(num);
              }}
            />
          </div>
        </div>

        <div className="mt-setup-section">
          <div className="mt-setup-label">Timer (minutes)</div>
          <div className="mt-option-row">
            {TIMER_OPTIONS.map(m => (
              <button
                key={m}
                className={`mt-option-btn ${timerMinutes === m && !customTimer ? 'selected' : ''}`}
                onClick={() => { setTimerMinutes(m); setCustomTimer(''); }}
              >
                {m}
              </button>
            ))}
            <input
              type="number"
              className={`mt-custom-input ${customTimer ? 'active' : ''}`}
              placeholder="Custom"
              value={customTimer}
              min={1}
              max={300}
              onChange={(e) => {
                const v = e.target.value;
                setCustomTimer(v);
                const num = parseInt(v, 10);
                if (num > 0) setTimerMinutes(num);
              }}
            />
          </div>
        </div>

        <button
          className="mt-start-btn"
          onClick={startTest}
          disabled={selectedTopics.length === 0}
        >
          Start Test ({questionCount} questions, {timerMinutes} min)
        </button>
      </div>
    );
  }

  if (phase === 'test') {
    const answered = Object.keys(answers).length;
    const q = questions[currentQ];
    const timerPercent = (timeLeft / (timerMinutes * 60)) * 100;
    const isLow = timeLeft < 60;

    return (
      <div className="mock-test-page">
        <div className="mt-test-header">
          <div className="mt-timer-bar">
            <div
              className={`mt-timer-fill ${isLow ? 'low' : ''}`}
              style={{ width: `${timerPercent}%` }}
            />
          </div>
          <div className="mt-test-info">
            <div className={`mt-timer ${isLow ? 'low' : ''}`}>{formatTime(timeLeft)}</div>
            <div className="mt-progress-text">{answered}/{questions.length} answered</div>
            <button className="mt-submit-btn" onClick={submitTest}>Submit Test</button>
          </div>
        </div>

        <div className="mt-question-nav">
          {questions.map((_, i) => (
            <button
              key={i}
              className={`mt-qnav-btn ${i === currentQ ? 'current' : ''} ${answers[i] !== undefined ? 'answered' : ''}`}
              onClick={() => setCurrentQ(i)}
            >
              {i + 1}
            </button>
          ))}
        </div>

        <div className="mt-question-card">
          <div className="mt-q-number">Question {currentQ + 1} of {questions.length}</div>
          <p className="mcq-question">{q.question}</p>
          <div className="mcq-options">
            {q.options.map((opt, i) => (
              <button
                key={i}
                className={`mcq-option ${answers[currentQ] === i ? 'selected' : ''}`}
                onClick={() => selectAnswer(currentQ, i)}
              >
                <span className="opt-letter">{String.fromCharCode(65 + i)}</span>
                <span className="opt-text">{opt}</span>
              </button>
            ))}
          </div>
          <div className="mt-q-actions">
            <button
              className="mt-nav-btn"
              onClick={() => setCurrentQ(Math.max(0, currentQ - 1))}
              disabled={currentQ === 0}
            >
              Previous
            </button>
            {answers[currentQ] !== undefined && (
              <button
                className="mt-clear-btn"
                onClick={() => setAnswers(prev => { const n = { ...prev }; delete n[currentQ]; return n; })}
              >
                Clear
              </button>
            )}
            <button
              className="mt-nav-btn"
              onClick={() => setCurrentQ(Math.min(questions.length - 1, currentQ + 1))}
              disabled={currentQ === questions.length - 1}
            >
              Next
            </button>
          </div>
          <div className="mt-shortcuts-hint">
            <span><kbd>A</kbd><kbd>B</kbd><kbd>C</kbd><kbd>D</kbd> select</span>
            <span><kbd>&larr;</kbd><kbd>&rarr;</kbd> navigate</span>
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'result') {
    const correct = questions.filter((q, i) => answers[i] === q.correct).length;
    const wrong = questions.filter((q, i) => answers[i] !== undefined && answers[i] !== q.correct).length;
    const unanswered = questions.length - Object.keys(answers).length;
    const accuracy = Object.keys(answers).length > 0 ? Math.round((correct / Object.keys(answers).length) * 100) : 0;

    const topicStats = {};
    questions.forEach((q, i) => {
      if (!topicStats[q.topicId]) topicStats[q.topicId] = { total: 0, correct: 0, wrong: 0, unanswered: 0 };
      topicStats[q.topicId].total++;
      if (answers[i] === undefined) topicStats[q.topicId].unanswered++;
      else if (answers[i] === q.correct) topicStats[q.topicId].correct++;
      else topicStats[q.topicId].wrong++;
    });

    return (
      <div className="mock-test-page">
        <div className="tp-header">
          <h1>Test Results</h1>
          <p className="tp-subtitle">{questions.length} questions | {formatTime(timeTaken)} time taken</p>
        </div>

        <div className="mt-result-summary">
          <div className="mt-result-card score">
            <div className="mt-result-value">{correct}/{questions.length}</div>
            <div className="mt-result-label">Score</div>
          </div>
          <div className="mt-result-card accuracy">
            <div className="mt-result-value">{accuracy}%</div>
            <div className="mt-result-label">Accuracy</div>
          </div>
          <div className="mt-result-card correct">
            <div className="mt-result-value">{correct}</div>
            <div className="mt-result-label">Correct</div>
          </div>
          <div className="mt-result-card wrong">
            <div className="mt-result-value">{wrong}</div>
            <div className="mt-result-label">Wrong</div>
          </div>
          <div className="mt-result-card skip">
            <div className="mt-result-value">{unanswered}</div>
            <div className="mt-result-label">Skipped</div>
          </div>
          <div className="mt-result-card time">
            <div className="mt-result-value">{formatTime(timeTaken)}</div>
            <div className="mt-result-label">Time Taken</div>
          </div>
        </div>

        <div className="mt-topic-breakdown">
          <h2>Topic Breakdown</h2>
          <div className="mt-topic-table">
            <div className="mt-table-header">
              <span>Topic</span>
              <span>Total</span>
              <span>Correct</span>
              <span>Wrong</span>
              <span>Skipped</span>
              <span>Accuracy</span>
            </div>
            {Object.entries(topicStats).map(([tid, st]) => {
              const attempted = st.correct + st.wrong;
              const acc = attempted > 0 ? Math.round((st.correct / attempted) * 100) : 0;
              return (
                <div key={tid} className="mt-table-row">
                  <span className="mt-table-topic">{getTopicName(tid)}</span>
                  <span>{st.total}</span>
                  <span className="correct-text">{st.correct}</span>
                  <span className="incorrect-text">{st.wrong}</span>
                  <span>{st.unanswered}</span>
                  <span>{acc}%</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-answer-sheet">
          <h2>Answer Sheet</h2>
          {questions.map((q, i) => {
            const userAns = answers[i];
            const isCorrect = userAns === q.correct;
            const isSkipped = userAns === undefined;
            let status = isSkipped ? 'skipped' : isCorrect ? 'correct' : 'incorrect';

            return (
              <div key={i} className={`mt-sheet-card ${status}`}>
                <div className="mt-sheet-header">
                  <span className="mt-sheet-num">Q{i + 1}</span>
                  <span className="mt-sheet-topic">{getTopicName(q.topicId)}</span>
                  <span
                    className="difficulty-badge"
                    style={{ background: getDifficultyColor(q.difficulty) + '20', color: getDifficultyColor(q.difficulty) }}
                  >
                    {q.difficulty}
                  </span>
                  <span className={`mt-sheet-status ${status}`}>
                    {isSkipped ? 'Skipped' : isCorrect ? 'Correct' : 'Wrong'}
                  </span>
                </div>
                <p className="mcq-question">{q.question}</p>
                <div className="mcq-options">
                  {q.options.map((opt, oi) => {
                    let cls = 'mcq-option';
                    if (oi === q.correct) cls += ' correct-answer';
                    else if (oi === userAns && !isCorrect) cls += ' wrong-answer';
                    if (oi === userAns) cls += ' selected';
                    return (
                      <div key={oi} className={cls}>
                        <span className="opt-letter">{String.fromCharCode(65 + oi)}</span>
                        <span className="opt-text">{opt}</span>
                        {oi === q.correct && <span className="mt-correct-mark">&#10003;</span>}
                        {oi === userAns && oi !== q.correct && <span className="mt-wrong-mark">&#10007;</span>}
                      </div>
                    );
                  })}
                </div>
                {q.explanation && (
                  <div className="mcq-explanation correct">
                    <div className="explanation-header">Explanation</div>
                    <div className="explanation-body">{renderContent(q.explanation)}</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-result-actions">
          <button className="mt-export-btn" onClick={() => window.print()}>
            Export as PDF
          </button>
          <button className="mt-start-btn" onClick={() => { setPhase('setup'); setQuestions([]); setAnswers({}); }}>
            Take Another Test
          </button>
          <Link to="/subjects" className="mt-back-link">Back to Subjects</Link>
        </div>
      </div>
    );
  }

  return null;
}

export default MockTestPage;
