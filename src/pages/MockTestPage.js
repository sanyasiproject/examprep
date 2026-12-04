import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { sittingKey } from '../utils/papers';
import { netScore, formatMarks, showScore, loadMarking, saveMarking } from '../utils/scoring';
import { subjects } from '../data/subjects';
import { ALL_TOPIC_IDS } from '../data/topicLoaders';
import { useTopicData } from '../utils/useTopicData';
import {
  DIFFICULTIES, matchesFilters, filterOptions, slowestQuestions,
  saveActiveQuestions, saveActiveState, loadActiveTest, clearActiveTest,
} from '../utils/mockTest';
import { renderQuestion } from '../components/PracticeQuestions';
import '../components/PracticeQuestions.css';
import './TopicPage.css';
import './MockTestPage.css';

// Number of test questions a topic offers
const topicCount = data => (data?.easyMcqQuestions?.length || 0) + (data?.mcqQuestions?.length || 0) + (data?.practiceQuestions?.length || 0);

// Every question a topic offers for a test: MCQs plus practice questions
function topicPool(data, topicId) {
  if (!data) return [];
  const easy = (data.easyMcqQuestions || []).map(q => ({ ...q, topicId, section: 'easy' }));
  const hard = (data.mcqQuestions || []).map(q => ({ ...q, topicId, section: 'hard' }));
  const practice = (data.practiceQuestions || []).map(q => ({
    ...q, topicId, section: 'practice', explanation: q.solution, difficulty: q.difficulty || 'Practice',
  }));
  return [...easy, ...hard, ...practice];
}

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
const POSITIVE_OPTIONS = [1, 2, 3, 4];
const NEGATIVE_OPTIONS = [0, 0.25, 0.5, 1];


function MockTestPage() {
  const { data: topicDataMap, loading } = useTopicData(ALL_TOPIC_IDS);
  const hasMcqs = t => t.available && topicCount(topicDataMap[t.id]) > 0;
  const availableTopics = useMemo(
    () => subjects.flatMap(s => s.topics).filter(t => t.available && topicCount(topicDataMap[t.id]) > 0),
    [topicDataMap]
  );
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
  const [timeTaken, setTimeTaken] = useState(0);
  const [posMark, setPosMark] = useState(() => loadMarking().pos);
  const [negMark, setNegMark] = useState(() => loadMarking().neg);
  const [marked, setMarked] = useState(new Set());
  const [visited, setVisited] = useState(new Set([0]));
  const [paperTitle, setPaperTitle] = useState('');
  const [filters, setFilters] = useState({ difficulty: 'all', exam: 'all', year: 'all' });
  const [qTimes, setQTimes] = useState({});
  const [activeTest, setActiveTest] = useState(loadActiveTest);
  const timeLeftRef = useRef(0);
  const currentQRef = useRef(0);
  const [searchParams] = useSearchParams();
  const paperParam = searchParams.get('paper');
  const negParam = Number(searchParams.get('neg'));
  const posParam = Number(searchParams.get('pos'));
  const timerRef = useRef(null);

  const submitTest = useCallback(() => {
    clearInterval(timerRef.current);
    const elapsed = Math.max(0, timerMinutes * 60 - timeLeftRef.current);
    clearActiveTest();
    setActiveTest(null);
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
      posMark,
      negMark,
      score: netScore(correct, wrong, posMark, negMark),
      maxScore: questions.length * posMark,
      paper: paperTitle || undefined,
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
        wrongKeys.push(`${q.topicId}_${q.section || (q.difficulty === 'Easy' || q.difficulty === 'Medium' ? 'easy' : 'hard')}_${q.id}`);
      }
    });
    if (wrongKeys.length > 0) {
      try {
        const existing = JSON.parse(localStorage.getItem('examprep_wrong_answers') || '[]');
        const merged = [...new Set([...existing, ...wrongKeys])];
        localStorage.setItem('examprep_wrong_answers', JSON.stringify(merged));
      } catch {}
    }
  }, [timerMinutes, questions, answers, posMark, negMark, paperTitle]);

  useEffect(() => {
    if (phase !== 'test') return;
    timerRef.current = setInterval(() => {
      const q = currentQRef.current;
      setQTimes(prev => ({ ...prev, [q]: (prev[q] || 0) + 1 }));
      setTimeLeft(prev => {
        timeLeftRef.current = prev - 1;
        if (prev <= 1) {
          submitTest();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [phase, submitTest]);

  const toggleMarked = useCallback((qIdx) => setMarked(prev => {
    const next = new Set(prev);
    if (next.has(qIdx)) next.delete(qIdx); else next.add(qIdx);
    return next;
  }), []);

  const questionsLen = questions.length;
  const handleKeyDown = useCallback((e) => {
    if (phase !== 'test') return;
    const key = e.key.toLowerCase();
    if (['a', 'b', 'c', 'd'].includes(key)) {
      e.preventDefault();
      selectAnswer(currentQ, key.charCodeAt(0) - 97);
    } else if (key === 'm') {
      e.preventDefault();
      toggleMarked(currentQ);
    } else if (key === 'arrowleft' || key === 'arrowup') {
      e.preventDefault();
      setCurrentQ(prev => Math.max(0, prev - 1));
    } else if (key === 'arrowright' || key === 'arrowdown') {
      e.preventDefault();
      setCurrentQ(prev => Math.min(questionsLen - 1, prev + 1));
    }
  }, [phase, currentQ, questionsLen, toggleMarked]);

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

    const shuffled = shuffle(filteredPool).slice(0, questionCount);
    if (shuffled.length === 0) return;
    saveActiveQuestions(shuffled);
    setQTimes({});
    timeLeftRef.current = timerMinutes * 60;
    setQuestions(shuffled);
    setAnswers({});
    setMarked(new Set());
    setVisited(new Set([0]));
    setCurrentQ(0);
    setTimeLeft(timerMinutes * 60);
    setPhase('test');
  };

  // Paper mode: /mock-test?paper=<sitting>&neg=<penalty> starts that sitting's questions directly
  useEffect(() => {
    if (!paperParam || loading || phase !== 'setup' || paperTitle === paperParam) return;
    const pool = ALL_TOPIC_IDS.flatMap(topicId =>
      topicPool(topicDataMap[topicId], topicId).filter(q => q.section === 'practice' && sittingKey(q.exam) === paperParam)
    );
    if (pool.length === 0) return;
    const minutes = Math.max(5, pool.length);
    setPaperTitle(paperParam);
    setPosMark(POSITIVE_OPTIONS.includes(posParam) ? posParam : 1);
    setNegMark(NEGATIVE_OPTIONS.includes(negParam) ? negParam : 0);
    const paperQs = shuffle(pool);
    saveActiveQuestions(paperQs);
    setQTimes({});
    timeLeftRef.current = minutes * 60;
    setQuestions(paperQs);
    setAnswers({});
    setMarked(new Set());
    setVisited(new Set([0]));
    setCurrentQ(0);
    setTimerMinutes(minutes);
    setTimeLeft(minutes * 60);
    setPhase('test');
  }, [paperParam, posParam, negParam, loading, phase, paperTitle, topicDataMap]);

  // Pool for the selected topics, and after the difficulty / exam / year filters
  const topicPoolAll = useMemo(
    () => selectedTopics.flatMap(id => topicPool(topicDataMap[id], id)),
    [selectedTopics, topicDataMap]
  );
  const filteredPool = useMemo(() => topicPoolAll.filter(q => matchesFilters(q, filters)), [topicPoolAll, filters]);
  const options = useMemo(() => filterOptions(topicPoolAll), [topicPoolAll]);

  useEffect(() => { currentQRef.current = currentQ; }, [currentQ]);

  // Autosave the running test so it can be resumed after a refresh or leaving the page
  useEffect(() => {
    if (phase !== 'test') return;
    saveActiveState({
      answers, marked: [...marked], visited: [...visited], qTimes, currentQ, timeLeft,
      timerMinutes, posMark, negMark, paperTitle,
    });
  }, [phase, answers, marked, visited, qTimes, currentQ, timeLeft, timerMinutes, posMark, negMark, paperTitle]);

  const resumeTest = () => {
    const t = loadActiveTest();
    if (!t) { setActiveTest(null); return; }
    setQuestions(t.questions);
    setAnswers(t.answers || {});
    setMarked(new Set(t.marked || []));
    setVisited(new Set(t.visited || [0]));
    setQTimes(t.qTimes || {});
    setCurrentQ(t.currentQ || 0);
    setTimerMinutes(t.timerMinutes);
    setPosMark(t.posMark);
    setNegMark(t.negMark);
    setPaperTitle(t.paperTitle || '');
    timeLeftRef.current = t.timeLeft;
    setTimeLeft(t.timeLeft);
    setPhase('test');
  };

  const discardTest = () => {
    clearActiveTest();
    setActiveTest(null);
  };

  // Every question shown at least once counts as visited
  useEffect(() => {
    if (phase === 'test') setVisited(prev => (prev.has(currentQ) ? prev : new Set(prev).add(currentQ)));
  }, [phase, currentQ]);

  // Palette state for one question, as on the SSC exam screen
  const qStatus = (i) => {
    const isAnswered = answers[i] !== undefined;
    if (marked.has(i)) return isAnswered ? 'answered-marked' : 'marked';
    if (isAnswered) return 'answered';
    return visited.has(i) ? 'not-answered' : 'not-visited';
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
    const maxQ = filteredPool.length;
    const startCount = Math.min(questionCount, maxQ || questionCount);
    const setFilter = (key, value) => setFilters(prev => ({ ...prev, [key]: value }));

    return (
      <div className="mock-test-page">
        <div className="tp-header">
          <Link to="/subjects" className="back-link">&larr; Subjects</Link>
          <h1>Mock Test</h1>
          <p className="tp-subtitle">{loading ? 'Loading topics…' : 'Configure your test and start practicing'}</p>
        </div>

        {activeTest && (
          <div className="mt-resume-banner">
            <div>
              <strong>{activeTest.paperTitle || 'Unfinished test'}</strong>
              <span className="mt-resume-meta">
                {Object.keys(activeTest.answers || {}).length}/{activeTest.questions.length} answered · {formatTime(activeTest.timeLeft)} left
              </span>
            </div>
            <div className="mt-resume-actions">
              <button className="mt-start-btn mt-resume-btn" onClick={resumeTest}>Resume</button>
              <button className="mt-clear-btn" onClick={discardTest}>Discard</button>
            </div>
          </div>
        )}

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
            <p className="mt-pool-info">{maxQ} questions available from selected topics{maxQ !== topicPoolAll.length ? ' and filters' : ''}</p>
          )}
        </div>

        <div className="mt-setup-section">
          <div className="mt-setup-label">Filters</div>
          <div className="pq-fields">
            <label className="pq-field">
              <span className="pq-field-label">Difficulty</span>
              <select className="pq-select" value={filters.difficulty} onChange={e => setFilter('difficulty', e.target.value)}>
                <option value="all">All levels</option>
                {DIFFICULTIES.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </label>
            <label className="pq-field">
              <span className="pq-field-label">Exam</span>
              <select className="pq-select" value={filters.exam} onChange={e => setFilter('exam', e.target.value)} disabled={!options.exams.length}>
                <option value="all">All exams</option>
                {options.exams.map(x => <option key={x} value={x}>{x}</option>)}
              </select>
            </label>
            <label className="pq-field">
              <span className="pq-field-label">Year</span>
              <select className="pq-select" value={filters.year} onChange={e => setFilter('year', e.target.value)} disabled={!options.years.length}>
                <option value="all">All years</option>
                {options.years.map(y => <option key={y} value={y}>{y}</option>)}
              </select>
            </label>
          </div>
          {(filters.exam !== 'all' || filters.year !== 'all') && (
            <p className="mt-pool-info">Exam and year filters use past-exam questions only.</p>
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

        <div className="mt-setup-section">
          <div className="mt-setup-label">Marks per correct answer</div>
          <div className="mt-option-row">
            {POSITIVE_OPTIONS.map(p => (
              <button
                key={p}
                className={`mt-option-btn ${posMark === p ? 'selected' : ''}`}
                onClick={() => { setPosMark(p); saveMarking(p, negMark); }}
              >
                +{p}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-setup-section">
          <div className="mt-setup-label">Negative marking (per wrong answer)</div>
          <div className="mt-option-row">
            {NEGATIVE_OPTIONS.map(n => (
              <button
                key={n}
                className={`mt-option-btn ${negMark === n ? 'selected' : ''}`}
                onClick={() => { setNegMark(n); saveMarking(posMark, n); }}
              >
                {n === 0 ? 'None' : `−${n}`}
              </button>
            ))}
          </div>
        </div>

        <button
          className="mt-start-btn"
          onClick={startTest}
          disabled={selectedTopics.length === 0}
        >
          Start Test ({startCount} questions, {timerMinutes} min, +{posMark}{negMark > 0 ? ` / −${negMark}` : ''})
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

        <div className="mt-palette">
          <div className="mt-question-nav">
            {questions.map((_, i) => (
              <button
                key={i}
                className={`mt-qnav-btn ${qStatus(i)} ${i === currentQ ? 'current' : ''}`}
                onClick={() => setCurrentQ(i)}
                title={qStatus(i).replace('-', ' ')}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <div className="mt-palette-legend">
            {[
              ['answered', 'Answered'],
              ['not-answered', 'Not answered'],
              ['not-visited', 'Not visited'],
              ['marked', 'Marked for review'],
              ['answered-marked', 'Answered & marked'],
            ].map(([cls, label]) => (
              <span key={cls} className="mt-legend-item">
                <span className={`mt-legend-swatch ${cls}`}>{questions.filter((_, i) => qStatus(i) === cls).length}</span>
                {label}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-question-card">
          <div className="mt-q-number">Question {currentQ + 1} of {questions.length}</div>
          <div className="mcq-question pq-q-text">{renderQuestion(q.question)}</div>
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
            <button
              className={`mt-mark-btn ${marked.has(currentQ) ? 'on' : ''}`}
              onClick={() => {
                const wasMarked = marked.has(currentQ);
                toggleMarked(currentQ);
                if (!wasMarked) setCurrentQ(Math.min(questions.length - 1, currentQ + 1));
              }}
            >
              {marked.has(currentQ) ? 'Unmark' : 'Mark for Review & Next'}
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
            <span><kbd>M</kbd> mark for review</span>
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
          <h1>{paperTitle || 'Test Results'}</h1>
          <p className="tp-subtitle">
            {questions.length} questions | {formatTime(timeTaken)} time taken
            {` | +${posMark} per correct`}{negMark > 0 && `, −${negMark} per wrong`}
          </p>
        </div>

        <div className="mt-result-summary">
          <div className="mt-result-card score">
            <div className="mt-result-value">{showScore(netScore(correct, wrong, posMark, negMark))}/{questions.length * posMark}</div>
            <div className="mt-result-label">Marks (+{posMark}{negMark > 0 ? ` / −${negMark}` : ''})</div>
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
            <div className="mt-result-label">Time Taken · {formatTime(Math.round(timeTaken / questions.length))}/Q</div>
          </div>
        </div>

        <p className="mt-marks-breakdown">
          {correct} correct × {posMark} = <span className="correct-text">+{correct * posMark}</span>
          {negMark > 0 && <> &nbsp;·&nbsp; {wrong} wrong × {negMark} = <span className="incorrect-text">{formatMarks(-Math.round(wrong * negMark * 100) / 100)}</span></>}
          {' '}&nbsp;→&nbsp; <strong>{showScore(netScore(correct, wrong, posMark, negMark))} {netScore(correct, wrong, posMark, negMark) === 1 ? 'mark' : 'marks'}</strong>
        </p>

        {slowestQuestions(qTimes).length > 0 && (
          <div className="mt-slowest">
            <h2>Slowest Questions</h2>
            <div className="mt-slowest-list">
              {slowestQuestions(qTimes).map(i => {
                const st = answers[i] === undefined ? 'skipped' : answers[i] === questions[i].correct ? 'correct' : 'incorrect';
                return (
                  <a key={i} href={`#mt-q-${i}`} className={`mt-slowest-item ${st}`}
                    onClick={e => { e.preventDefault(); document.getElementById(`mt-q-${i}`)?.scrollIntoView({ behavior: 'smooth' }); }}>
                    <span className="mt-slowest-q">Q{i + 1}</span>
                    <span className="mt-slowest-time">{formatTime(qTimes[i])}</span>
                    <span className="mt-slowest-status">{st === 'skipped' ? 'Skipped' : st === 'correct' ? 'Correct' : 'Wrong'}</span>
                  </a>
                );
              })}
            </div>
          </div>
        )}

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
              <span>Marks</span>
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
                  <span>{showScore(netScore(st.correct, st.wrong, posMark, negMark))}/{st.total * posMark}</span>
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
              <div key={i} id={`mt-q-${i}`} className={`mt-sheet-card ${status}`}>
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
                  <span className="mt-sheet-time" title="Time spent">⏱ {formatTime(qTimes[i] || 0)}</span>
                  <span className={`mt-sheet-marks ${status}`}>
                    {formatMarks(isSkipped ? 0 : isCorrect ? posMark : -negMark)}
                  </span>
                </div>
                <div className="mcq-question pq-q-text">{renderQuestion(q.question)}</div>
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
