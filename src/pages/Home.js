import React from 'react';
import { Link } from 'react-router-dom';
import { subjects } from '../data/subjects';
import { practiceCounts, mcqCounts } from '../data/practiceCounts';
import './Home.css';

const total = (counts) => Object.values(counts).reduce((a, b) => a + b, 0);

function Home() {
  const availableTopics = subjects.reduce((sum, s) => sum + s.topics.filter(t => t.available).length, 0);
  const stats = [
    { label: "Subjects", value: String(subjects.length), icon: "📚" },
    { label: "Topics", value: String(availableTopics), icon: "📋" },
    { label: "Practice Questions", value: total(practiceCounts).toLocaleString('en-IN'), icon: "🧮" },
    { label: "MCQs", value: total(mcqCounts).toLocaleString('en-IN'), icon: "✅" },
  ];

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">Competitive Exam Preparation</div>
          <h1 className="hero-title">
            Master Every Topic.<br />
            <span className="hero-gradient">Crack Every Exam.</span>
          </h1>
          <p className="hero-subtitle">
            Comprehensive study material with theory, formulas, solved examples, and MCQs
            covering SSC, Banking, Railways, and all competitive exams.
          </p>
          <div className="hero-actions">
            <Link to="/subjects" className="btn btn-primary">Start Learning</Link>
            <Link to="/subjects" className="btn btn-secondary">Browse All Topics</Link>
          </div>
        </div>
        <div className="hero-stats">
          {stats.map(s => (
            <div key={s.label} className="stat-card">
              <span className="stat-icon">{s.icon}</span>
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="subjects-preview">
        <h2 className="section-title">Exam Sections</h2>
        <div className="subject-grid">
          {subjects.map(subject => (
            <Link
              key={subject.id}
              to={`/subjects/${subject.id}`}
              className="subject-card"
            >
              <div className="subject-icon" style={{ background: subject.color + '20', color: subject.color }}>
                {subject.icon}
              </div>
              <h3>{subject.name}</h3>
              <p>{subject.description}</p>
              <div className="topic-count">
                {subject.topics.length} Topics
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="features">
        <h2 className="section-title">What You Get</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">📖</div>
            <h3>Detailed Theory</h3>
            <p>Clear, concise explanations of every concept with real-world examples</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📝</div>
            <h3>Important Formulas</h3>
            <p>All formulas at a glance — quick revision before your exam</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💡</div>
            <h3>Solved Examples</h3>
            <p>Step-by-step solutions to understand the approach and methodology</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Practice MCQs</h3>
            <p>Medium to very hard problems inspired by previous year Mains questions</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
