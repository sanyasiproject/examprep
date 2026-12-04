import React, { useState, useRef, useEffect, useMemo } from 'react';
import { PAGE_SIZES } from '../utils/usePracticeProgress';
import './PracticeQuestions.css';

const STATUS_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'new', label: 'Not attempted' },
  { id: 'correct', label: 'Correct' },
  { id: 'wrong', label: 'Wrong' },
];
const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];

// Exam family from a tag like "CHSL Tier II - 10 Jan 2024 - Shift 1" → "CHSL Tier II"
const examFamily = (exam) => (exam || '').split(' - ')[0].trim();

// Page numbers with ellipsis gaps, e.g. 1 … 4 5 6 … 20
function getPageList(current, total) {
  const pages = new Set([1, total, current - 1, current, current + 1]);
  const sorted = [...pages].filter(p => p >= 1 && p <= total).sort((a, b) => a - b);
  const list = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) list.push('gap-' + p);
    list.push(p);
  });
  return list;
}

// Question text: runs of "a | b | c" lines become a table, other lines stay as text
function renderQuestion(text) {
  const lines = text.split('\n');
  const out = [];
  let rows = [];
  const flush = () => {
    if (!rows.length) return;
    if (rows.length < 2) {
      out.push(<span key={'l' + out.length}>{rows[0].join(' | ')}{'\n'}</span>);
      rows = [];
      return;
    }
    const [head, ...body] = rows;
    out.push(
      <div className="pq-table-wrap" key={'t' + out.length}>
        <table className="pq-table">
          <thead><tr>{head.map((c, i) => <th key={i}>{c}</th>)}</tr></thead>
          <tbody>{body.map((r, ri) => <tr key={ri}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
    );
    rows = [];
  };
  lines.forEach(line => {
    if (line.includes('|')) { rows.push(line.split('|').map(c => c.trim())); return; }
    flush();
    out.push(<span key={'l' + out.length}>{line}{'\n'}</span>);
  });
  flush();
  return out;
}

const formatClock = (sec) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;

// mode "practice": unsolved questions; mode "solved": questions moved to Solved
function PracticeQuestions({ questions, progress, mode = 'practice', emptyText, favorite }) {
  const { attempts, answer, reset, moveToSolved, moveToPractice, pageSize, setPageSize } = progress;
  const [page, setPage] = useState(1);
  const [revealed, setRevealed] = useState({});
  const [statusFilter, setStatusFilter] = useState('all');
  const [examFilter, setExamFilter] = useState('all');
  const [diffFilter, setDiffFilter] = useState('all');
  const [gotoValue, setGotoValue] = useState('');
  const [gotoMessage, setGotoMessage] = useState('');
  const [highlightId, setHighlightId] = useState(null);
  const [timer, setTimer] = useState({ running: false, start: 0, answered: 0 });
  const [now, setNow] = useState(Date.now());
  const topRef = useRef(null);
  const isPractice = mode === 'practice';

  const exams = useMemo(
    () => [...new Set(questions.map(q => examFamily(q.exam)).filter(Boolean))].sort(),
    [questions]
  );
  const hasDifficulty = questions.some(q => q.difficulty);

  const statusOf = (q) => attempts[q.id] === undefined ? 'new' : attempts[q.id] === q.correct ? 'correct' : 'wrong';
  const filtered = questions.filter(q =>
    (statusFilter === 'all' || statusOf(q) === statusFilter) &&
    (examFilter === 'all' || examFamily(q.exam) === examFilter) &&
    (diffFilter === 'all' || q.difficulty === diffFilter)
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * pageSize;
  const pageQuestions = filtered.slice(start, start + pageSize);

  useEffect(() => {
    if (page !== safePage) setPage(safePage);
  }, [page, safePage]);

  useEffect(() => {
    if (!timer.running) return undefined;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [timer.running]);

  useEffect(() => {
    if (highlightId === null) return;
    document.getElementById(`pq-${highlightId}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const t = setTimeout(() => setHighlightId(null), 2000);
    return () => clearTimeout(t);
  }, [highlightId, safePage]);

  const goTo = (p) => {
    setPage(p);
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const changeFilter = (setter) => (value) => { setter(value); setPage(1); };

  const changePageSize = (size) => {
    setPageSize(size);
    setPage(1);
  };

  const toggleReveal = (id) => setRevealed(prev => ({ ...prev, [id]: !prev[id] }));

  const handleAnswer = (id, idx) => {
    if (attempts[id] !== undefined) return;
    answer(id, idx);
    if (timer.running) setTimer(t => ({ ...t, answered: t.answered + 1 }));
  };

  const handleReset = (id) => {
    reset(id);
    setRevealed(prev => ({ ...prev, [id]: false }));
  };

  const jumpTo = (e) => {
    e.preventDefault();
    const id = Number(gotoValue);
    if (!id) return;
    let idx = filtered.findIndex(q => q.id === id);
    if (idx === -1 && questions.some(q => q.id === id)) {
      // Question exists but is hidden by a filter: clear filters and look again
      setStatusFilter('all'); setExamFilter('all'); setDiffFilter('all');
      idx = questions.findIndex(q => q.id === id);
    }
    if (idx === -1) {
      setGotoMessage(isPractice ? `Q${id} is not in Practice (it may be in Solved).` : `Q${id} is not in Solved.`);
      return;
    }
    setGotoMessage('');
    setPage(Math.floor(idx / pageSize) + 1);
    setHighlightId(id);
  };

  const toggleTimer = () => {
    if (timer.running) setTimer({ running: false, start: 0, answered: 0 });
    else { setNow(Date.now()); setTimer({ running: true, start: Date.now(), answered: 0 }); }
  };
  const elapsed = timer.running ? Math.max(0, Math.floor((now - timer.start) / 1000)) : 0;

  const attemptedIds = questions.filter(q => attempts[q.id] !== undefined).map(q => q.id);
  const correctIds = questions.filter(q => attempts[q.id] === q.correct).map(q => q.id);
  const wrongCount = attemptedIds.length - correctIds.length;
  const notAttempted = questions.length - attemptedIds.length;
  const accuracy = attemptedIds.length ? Math.round((correctIds.length / attemptedIds.length) * 100) : 0;
  const pct = (n) => (questions.length ? (n / questions.length) * 100 : 0);

  if (questions.length === 0) {
    return <div className="pq-empty">{emptyText || 'No questions here yet.'}</div>;
  }

  const pager = totalPages > 1 && (
    <nav className="pq-pager" aria-label="Pages">
      <button className="pq-page-btn" disabled={safePage === 1} onClick={() => goTo(safePage - 1)}>‹ Prev</button>
      {getPageList(safePage, totalPages).map(p => (
        typeof p === 'string'
          ? <span key={p} className="pq-gap">…</span>
          : <button key={p} className={`pq-page-btn ${p === safePage ? 'active' : ''}`} onClick={() => goTo(p)}>{p}</button>
      ))}
      <button className="pq-page-btn" disabled={safePage === totalPages} onClick={() => goTo(safePage + 1)}>Next ›</button>
    </nav>
  );

  return (
    <div className="pq" ref={topRef}>
      <section className="pq-summary">
        <div className="pq-tiles">
          <div className="pq-tile correct">
            <span className="pq-tile-value">{correctIds.length}</span>
            <span className="pq-tile-label">Correct</span>
          </div>
          <div className="pq-tile wrong">
            <span className="pq-tile-value">{wrongCount}</span>
            <span className="pq-tile-label">Wrong</span>
          </div>
          <div className="pq-tile">
            <span className="pq-tile-value">{notAttempted}</span>
            <span className="pq-tile-label">Not attempted</span>
          </div>
          <div className="pq-tile">
            <span className="pq-tile-value">{accuracy}%</span>
            <span className="pq-tile-label">Accuracy</span>
          </div>
        </div>

        <div className="pq-progress" aria-hidden="true">
          <div className="pq-progress-correct" style={{ width: `${pct(correctIds.length)}%` }} />
          <div className="pq-progress-wrong" style={{ width: `${pct(wrongCount)}%` }} />
        </div>

        {isPractice && (
          <div className="pq-bulk">
            <button
              className="pq-btn success"
              disabled={correctIds.length === 0}
              onClick={() => moveToSolved(correctIds)}
            >
              ✓ Move correct to Solved ({correctIds.length})
            </button>
            <button
              className="pq-btn primary"
              disabled={attemptedIds.length === 0}
              onClick={() => moveToSolved(attemptedIds)}
            >
              Move all attempted to Solved ({attemptedIds.length})
            </button>
          </div>
        )}
      </section>

      <section className="pq-filters">
        <div className="pq-chips" role="group" aria-label="Filter by result">
          {STATUS_FILTERS.map(f => (
            <button
              key={f.id}
              className={`pq-chip ${statusFilter === f.id ? 'active' : ''}`}
              onClick={() => changeFilter(setStatusFilter)(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="pq-fields">
          {exams.length > 1 && (
            <label className="pq-field">
              <span className="pq-field-label">Exam</span>
              <select className="pq-select" value={examFilter} onChange={e => changeFilter(setExamFilter)(e.target.value)}>
                <option value="all">All exams</option>
                {exams.map(ex => <option key={ex} value={ex}>{ex}</option>)}
              </select>
            </label>
          )}
          {hasDifficulty && (
            <label className="pq-field">
              <span className="pq-field-label">Difficulty</span>
              <select className="pq-select" value={diffFilter} onChange={e => changeFilter(setDiffFilter)(e.target.value)}>
                <option value="all">All levels</option>
                {DIFFICULTIES.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </label>
          )}
          <label className="pq-field">
            <span className="pq-field-label">Per page</span>
            <select className="pq-select" value={pageSize} onChange={e => changePageSize(Number(e.target.value))}>
              {PAGE_SIZES.map(s => <option key={s} value={s}>{s} questions</option>)}
            </select>
          </label>
          <form className="pq-field pq-field-goto" onSubmit={jumpTo}>
            <label className="pq-field-label" htmlFor={`pq-goto-${mode}`}>Go to question</label>
            <div className="pq-goto">
              <input
                id={`pq-goto-${mode}`}
                className="pq-input"
                type="number"
                min="1"
                inputMode="numeric"
                placeholder="e.g. 25"
                value={gotoValue}
                onChange={e => { setGotoValue(e.target.value); setGotoMessage(''); }}
              />
              <button type="submit" className="pq-btn pq-go">Go</button>
            </div>
          </form>
          <div className="pq-field">
            <span className="pq-field-label">Timer</span>
            <button className={`pq-btn pq-timer-btn ${timer.running ? 'primary' : ''}`} onClick={toggleTimer}>
              {timer.running
                ? <>■ {formatClock(elapsed)}{timer.answered > 0 && ` · ${Math.round(elapsed / timer.answered)}s/Q`}</>
                : '⏱ Start'}
            </button>
          </div>
        </div>
        {gotoMessage && <p className="pq-goto-msg">{gotoMessage}</p>}
      </section>

      <div className="pq-toolbar">
        <span className="pq-count">
          {filtered.length === 0
            ? 'No questions match these filters'
            : <>Showing <strong>{start + 1}–{start + pageQuestions.length}</strong> of <strong>{filtered.length}</strong>{filtered.length !== questions.length && ` (filtered from ${questions.length})`}</>}
        </span>
      </div>
      {pager && <div className="pq-pager-row">{pager}</div>}

      <div className="pq-list">
        {pageQuestions.map(q => {
          const pick = attempts[q.id];
          const isAnswered = pick !== undefined;
          const isOpen = revealed[q.id];
          const status = !isAnswered ? '' : pick === q.correct ? 'correct' : 'wrong';
          const isFav = favorite?.isFav(q.id);
          return (
            <article
              key={q.id}
              id={`pq-${q.id}`}
              className={`pq-card ${status} ${highlightId === q.id ? 'highlight' : ''}`}
            >
              <header className="pq-card-head">
                <span className="pq-qno">Q{q.id}</span>
                {q.exam && <span className="pq-exam">{q.exam}</span>}
                {q.difficulty && (
                  <span className={`pq-diff ${q.difficulty.toLowerCase()}`} title="Estimated difficulty">{q.difficulty}</span>
                )}
                {status && (
                  <span className={`pq-status ${status}`}>{status === 'correct' ? '✓ Correct' : '✗ Wrong'}</span>
                )}
                {favorite && (
                  <button
                    className={`pq-fav ${isFav ? 'active' : ''}`}
                    onClick={() => favorite.toggle(q.id)}
                    title={isFav ? 'Remove from favorites' : 'Add to favorites'}
                    aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
                  >
                    {isFav ? '♥' : '♡'}
                  </button>
                )}
              </header>

              <div className="pq-question">{renderQuestion(q.question)}</div>

              <div className="pq-options">
                {q.options.map((opt, idx) => {
                  let cls = 'pq-option';
                  let mark = null;
                  if (isAnswered && idx === q.correct) { cls += ' correct'; mark = '✓'; }
                  else if (isAnswered && pick === idx) { cls += ' wrong'; mark = '✗'; }
                  return (
                    <button key={idx} className={cls} onClick={() => handleAnswer(q.id, idx)} disabled={isAnswered}>
                      <span className="pq-letter">{String.fromCharCode(65 + idx)}</span>
                      <span className="pq-opt-text">{opt}</span>
                      {mark && <span className="pq-mark">{mark}</span>}
                    </button>
                  );
                })}
              </div>

              <footer className="pq-card-foot">
                <button className="pq-btn ghost" onClick={() => toggleReveal(q.id)}>
                  {isOpen ? 'Hide solution ▲' : 'Show solution ▼'}
                </button>
                <div className="pq-card-buttons">
                  {isAnswered && (
                    <button className="pq-btn" onClick={() => handleReset(q.id)}>↺ Reset</button>
                  )}
                  {isPractice
                    ? <button className="pq-btn" onClick={() => moveToSolved([q.id])}>Move to Solved →</button>
                    : <button className="pq-btn" onClick={() => moveToPractice(q.id)}>← Back to Practice</button>}
                </div>
              </footer>

              {isOpen && (
                <div className="pq-solution">
                  <div className="pq-solution-title">Solution</div>
                  <ol className="pq-steps">
                    {q.solution.split('\n').filter(s => s.trim()).map((step, i) => <li key={i}>{step}</li>)}
                  </ol>
                  <div className="pq-answer">
                    Answer: <strong>({String.fromCharCode(65 + q.correct)}) {q.answer}</strong>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {pager && <div className="pq-pager-row bottom">{pager}</div>}
    </div>
  );
}

export { renderQuestion };
export default PracticeQuestions;
