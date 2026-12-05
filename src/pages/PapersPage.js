import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ALL_TOPIC_IDS } from '../data/topicLoaders';
import { useTopicData } from '../utils/useTopicData';
import { sittingKey, sittingParts } from '../utils/papers';
import './TopicPage.css';
import './PapersPage.css';

const MIN_QUESTIONS = 10;
const POSITIVE_OPTIONS = [1, 2, 3, 4];
const NEGATIVE_OPTIONS = [0, 0.25, 0.5, 1];
const OPEN_GROUPS = 2;
const TYPES = [
  { id: 'all', label: 'All types' },
  { id: 'official', label: 'Official' },
  { id: 'memory', label: 'Memory-based' },
  { id: 'unverified', label: 'Unverified' },
];

// Source type from the shift label, e.g. "Shift 2 (Memory-based)"
function paperType(shift) {
  if (/memory-based/i.test(shift)) return 'memory';
  if (/unverified/i.test(shift)) return 'unverified';
  return 'official';
}

// Previous-year sittings rebuilt from the practice questions' exam tags, grouped by exam and year
function PapersPage() {
  const { data, loading } = useTopicData(ALL_TOPIC_IDS);
  const [family, setFamily] = useState('all');
  const [year, setYear] = useState('all');
  const [type, setType] = useState('all');
  const [query, setQuery] = useState('');
  const [pos, setPos] = useState(2);
  const [neg, setNeg] = useState(0.5);
  const [toggled, setToggled] = useState({});

  const papers = useMemo(() => {
    const counts = {};
    ALL_TOPIC_IDS.forEach(id => (data[id]?.practiceQuestions || []).forEach(q => {
      const key = sittingKey(q.exam);
      if (key) counts[key] = (counts[key] || 0) + 1;
    }));
    return Object.entries(counts)
      .filter(([, n]) => n >= MIN_QUESTIONS)
      .map(([key, count]) => {
        const parts = sittingParts(key);
        return {
          key, count, ...parts,
          year: parts.time ? new Date(parts.time).getFullYear() : null,
          type: paperType(parts.shift),
          label: parts.shift.replace(/\s*\((memory-based|unverified)\)/i, '') || 'Paper',
        };
      })
      .sort((a, b) => b.time - a.time || a.key.localeCompare(b.key));
  }, [data]);

  const families = [...new Set(papers.map(p => p.family))].sort();
  const years = [...new Set(papers.map(p => p.year).filter(Boolean))].sort((a, b) => b - a);
  const q = query.trim().toLowerCase();

  const shown = papers.filter(p =>
    (family === 'all' || p.family === family) &&
    (year === 'all' || p.year === Number(year)) &&
    (type === 'all' || p.type === type) &&
    (!q || p.key.toLowerCase().includes(q)));

  // exam + year groups, each holding date cards with their shifts
  const groups = [];
  const byGroup = {};
  shown.forEach(p => {
    const gid = `${p.family}|${p.year}`;
    if (!byGroup[gid]) {
      byGroup[gid] = { id: gid, family: p.family, year: p.year, dates: [], byDate: {}, total: 0 };
      groups.push(byGroup[gid]);
    }
    const g = byGroup[gid];
    if (!g.byDate[p.date]) { g.byDate[p.date] = { date: p.date, papers: [] }; g.dates.push(g.byDate[p.date]); }
    g.byDate[p.date].papers.push(p);
    g.total += 1;
  });
  groups.forEach(g => g.dates.forEach(d => d.papers.sort((a, b) => a.label.localeCompare(b.label, undefined, { numeric: true }))));

  const filtering = family !== 'all' || year !== 'all' || type !== 'all' || q;
  const isOpen = (g, i) => (g.id in toggled ? toggled[g.id] : (filtering || i < OPEN_GROUPS));
  const toggle = (g, i) => setToggled(t => ({ ...t, [g.id]: !isOpen(g, i) }));
  const setAll = open => setToggled(Object.fromEntries(groups.map(g => [g.id, open])));

  return (
    <div className="topic-page papers-page">
      <div className="tp-header">
        <Link to="/mock-test" className="back-link">← Mock Test</Link>
        <h1>🗂 Previous-Year Papers</h1>
        <p className="tp-subtitle">
          {loading
            ? 'Loading papers…'
            : `${papers.length} exam sittings rebuilt from the maths questions (sittings with ${MIN_QUESTIONS}+ questions). Timed at 1 minute per question.`}
        </p>
      </div>

      <div className="pp-panel">
        <div className="pp-chips">
          {['all', ...families].map(f => (
            <button key={f} className={`pq-chip ${family === f ? 'active' : ''}`} onClick={() => setFamily(f)}>
              {f === 'all' ? `All (${papers.length})` : `${f} (${papers.filter(p => p.family === f).length})`}
            </button>
          ))}
        </div>

        <div className="pp-fields">
          <label className="pp-field">
            Search
            <input className="pq-input" type="search" placeholder="e.g. 12 Sep 2025" value={query} onChange={e => setQuery(e.target.value)} />
          </label>
          <label className="pp-field">
            Year
            <select className="pq-select" value={year} onChange={e => setYear(e.target.value)}>
              <option value="all">All years</option>
              {years.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </label>
          <label className="pp-field">
            Paper type
            <select className="pq-select" value={type} onChange={e => setType(e.target.value)}>
              {TYPES.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}
            </select>
          </label>
          <label className="pp-field">
            Marks per correct
            <select className="pq-select" value={pos} onChange={e => setPos(Number(e.target.value))}>
              {POSITIVE_OPTIONS.map(p => <option key={p} value={p}>+{p} per correct</option>)}
            </select>
          </label>
          <label className="pp-field">
            Negative marking
            <select className="pq-select" value={neg} onChange={e => setNeg(Number(e.target.value))}>
              {NEGATIVE_OPTIONS.map(n => <option key={n} value={n}>{n === 0 ? 'None' : `−${n} per wrong`}</option>)}
            </select>
          </label>
        </div>
      </div>

      {!loading && (
        <div className="pp-summary">
          <span>{shown.length} sitting{shown.length === 1 ? '' : 's'} in {groups.length} group{groups.length === 1 ? '' : 's'}</span>
          {groups.length > 1 && (
            <span className="pp-summary-actions">
              <button className="pp-link" onClick={() => setAll(true)}>Expand all</button>
              <button className="pp-link" onClick={() => setAll(false)}>Collapse all</button>
            </span>
          )}
        </div>
      )}

      {!loading && shown.length === 0 && <p className="pp-empty">No papers match these filters.</p>}

      <div className="pp-groups">
        {groups.map((g, i) => {
          const open = isOpen(g, i);
          return (
            <section key={g.id} className={`pp-group ${open ? 'open' : ''}`}>
              <button className="pp-group-head" onClick={() => toggle(g, i)} aria-expanded={open}>
                <span className="pp-group-title">{g.family} <span className="pp-group-year">{g.year || '—'}</span></span>
                <span className="pp-group-meta">{g.total} sitting{g.total === 1 ? '' : 's'} · {g.dates.length} day{g.dates.length === 1 ? '' : 's'}</span>
                <span className="pp-group-arrow">{open ? '▾' : '▸'}</span>
              </button>
              {open && (
                <div className="pp-date-grid">
                  {g.dates.map(d => (
                    <div key={d.date} className="pp-date-card">
                      <div className="pp-date-title">{d.date}</div>
                      {d.papers.map(p => (
                        <Link key={p.key} className="pp-shift" to={`/mock-test?paper=${encodeURIComponent(p.key)}&pos=${pos}&neg=${neg}`}>
                          <span className="pp-shift-name">
                            {p.label}
                            {p.type !== 'official' && <span className={`pp-badge ${p.type}`}>{p.type === 'memory' ? 'Memory-based' : 'Unverified'}</span>}
                          </span>
                          <span className="pp-shift-meta">{p.count} Qs · {p.count * pos} marks · {p.count} min</span>
                          <span className="pp-shift-go">Start →</span>
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}

export default PapersPage;
