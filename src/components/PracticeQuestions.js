import React, { useState, useRef, useEffect } from 'react';
import { PAGE_SIZES } from '../utils/usePracticeProgress';
import './PracticeQuestions.css';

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

// mode "practice": unsolved questions; mode "solved": questions moved to Solved
function PracticeQuestions({ questions, progress, mode = 'practice', emptyText }) {
  const { attempts, answer, reset, moveToSolved, moveToPractice, pageSize, setPageSize } = progress;
  const [page, setPage] = useState(1);
  const [revealed, setRevealed] = useState({});
  const topRef = useRef(null);
  const isPractice = mode === 'practice';

  const totalPages = Math.max(1, Math.ceil(questions.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * pageSize;
  const pageQuestions = questions.slice(start, start + pageSize);

  useEffect(() => {
    if (page !== safePage) setPage(safePage);
  }, [page, safePage]);

  const goTo = (p) => {
    setPage(p);
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const changePageSize = (size) => {
    setPageSize(size);
    setPage(1);
  };

  const toggleReveal = (id) => setRevealed(prev => ({ ...prev, [id]: !prev[id] }));

  const handleReset = (id) => {
    reset(id);
    setRevealed(prev => ({ ...prev, [id]: false }));
  };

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

      <div className="pq-toolbar">
        <span className="pq-count">
          Showing <strong>{start + 1}–{start + pageQuestions.length}</strong> of <strong>{questions.length}</strong>
        </span>
        <label className="pq-size">
          Questions per page
          <select value={pageSize} onChange={e => changePageSize(Number(e.target.value))}>
            {PAGE_SIZES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </label>
      </div>
      {pager && <div className="pq-pager-row">{pager}</div>}

      <div className="pq-list">
        {pageQuestions.map(q => {
          const pick = attempts[q.id];
          const isAnswered = pick !== undefined;
          const isOpen = revealed[q.id];
          const status = !isAnswered ? '' : pick === q.correct ? 'correct' : 'wrong';
          return (
            <article key={q.id} className={`pq-card ${status}`}>
              <header className="pq-card-head">
                <span className="pq-qno">Q{q.id}</span>
                {q.exam && <span className="pq-exam">{q.exam}</span>}
                {status && (
                  <span className={`pq-status ${status}`}>{status === 'correct' ? '✓ Correct' : '✗ Wrong'}</span>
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
                    <button key={idx} className={cls} onClick={() => answer(q.id, idx)} disabled={isAnswered}>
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

export default PracticeQuestions;
