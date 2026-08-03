import React from 'react';
import { Link } from 'react-router-dom';
import { subjects } from '../data/subjects';
import './Home.css';

function Subjects() {
  return (
    <div className="subjects-preview" style={{ paddingTop: '60px', minHeight: '80vh' }}>
      <h2 className="section-title">All Subjects</h2>
      <div className="subject-grid">
        {subjects.map(subject => (
          <Link
            key={subject.id}
            to={`/subjects/${subject.id}`}
            className={`subject-card ${subject.comingSoon ? 'coming-soon' : ''}`}
          >
            {subject.comingSoon && <div className="badge-coming-soon">Coming Soon</div>}
            <div className="subject-icon" style={{ background: subject.color + '20', color: subject.color }}>
              {subject.icon}
            </div>
            <h3>{subject.name}</h3>
            <p>{subject.description}</p>
            <div className="topic-count">
              {subject.topics.filter(t => t.available).length}/{subject.topics.length} Topics Available
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Subjects;
