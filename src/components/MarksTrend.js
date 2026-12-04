import React, { useState } from 'react';
import { showScore } from '../utils/scoring';
import './MarksTrend.css';

const W = 640;
const H = 220;
const PAD = { top: 16, right: 16, bottom: 32, left: 52 };
const LAST_N = 20;

// Marks % for one saved test (tests from before marking was saved have no maxScore)
const marksPct = h => Math.round((h.score / h.maxScore) * 1000) / 10;

// Line chart of marks % over the last tests that saved marks
function MarksTrend({ history }) {
  const [hover, setHover] = useState(null);
  const points = history.filter(h => h.score !== undefined && h.maxScore > 0).slice(-LAST_N);
  if (points.length < 2) {
    return <p className="mt-trend-empty">Take at least 2 tests to see your marks trend.</p>;
  }

  const minPct = Math.min(0, ...points.map(marksPct));
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;
  const x = i => PAD.left + (points.length === 1 ? innerW / 2 : (i / (points.length - 1)) * innerW);
  const y = v => PAD.top + ((100 - v) / (100 - minPct)) * innerH;
  const ticks = minPct < 0 ? [minPct, 0, 50, 100] : [0, 25, 50, 75, 100];
  const path = points.map((h, i) => `${i ? 'L' : 'M'}${x(i)},${y(marksPct(h))}`).join(' ');
  const latest = marksPct(points[points.length - 1]);
  const best = Math.max(...points.map(marksPct));
  const fmtDate = d => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });

  return (
    <div className="mt-trend">
      <div className="mt-trend-head">
        <span>Latest <strong>{showScore(latest)}%</strong></span>
        <span>Best <strong>{showScore(best)}%</strong></span>
        <span>Last {points.length} tests</span>
      </div>
      <div className="mt-trend-plot">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Marks percentage over the last ${points.length} tests`}>
          {ticks.map(t => (
            <g key={t}>
              <line className="mt-trend-grid" x1={PAD.left} x2={W - PAD.right} y1={y(t)} y2={y(t)} />
              <text className="mt-trend-axis" x={PAD.left - 8} y={y(t) + 4} textAnchor="end">{showScore(Math.round(t))}%</text>
            </g>
          ))}
          <path className="mt-trend-line" d={path} />
          {points.map((h, i) => (
            <g key={i} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
              <circle className="mt-trend-hit" cx={x(i)} cy={y(marksPct(h))} r={14} />
              <circle className={`mt-trend-dot ${hover === i ? 'on' : ''}`} cx={x(i)} cy={y(marksPct(h))} r={hover === i ? 6 : 4} />
            </g>
          ))}
          <text className="mt-trend-axis" x={PAD.left} y={H - 8}>{fmtDate(points[0].date)}</text>
          <text className="mt-trend-axis" x={W - PAD.right} y={H - 8} textAnchor="end">{fmtDate(points[points.length - 1].date)}</text>
        </svg>
        {hover !== null && (
          <div
            className={`mt-trend-tip ${x(hover) > W * 0.7 ? 'right' : x(hover) < W * 0.3 ? 'left' : ''}`}
            style={{ left: `${(x(hover) / W) * 100}%`, top: `${(y(marksPct(points[hover])) / H) * 100}%` }}
          >
            <strong>{showScore(marksPct(points[hover]))}%</strong> · {showScore(points[hover].score)}/{points[hover].maxScore} marks
            <div className="mt-trend-tip-sub">
              {points[hover].paper || `${points[hover].totalQ} Qs`} · {fmtDate(points[hover].date)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default MarksTrend;
