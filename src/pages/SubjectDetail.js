import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { subjects } from '../data/subjects';
import './SubjectDetail.css';

function SubjectDetail() {
  const { subjectId } = useParams();
  const subject = subjects.find(s => s.id === subjectId);

  if (!subject) {
    return (
      <div className="not-found">
        <h2>Subject not found</h2>
        <Link to="/subjects" className="btn btn-primary">Back to Subjects</Link>
      </div>
    );
  }

  return (
    <div className="subject-detail">
      <div className="sd-header">
        <Link to="/subjects" className="back-link">← Back to Subjects</Link>
        <div className="sd-title-row">
          <div className="sd-icon" style={{ background: subject.color + '20', color: subject.color }}>
            {subject.icon}
          </div>
          <div>
            <h1>{subject.name}</h1>
            <p className="sd-desc">{subject.description}</p>
          </div>
        </div>
      </div>

      <div className="topics-grid">
        {subject.topics.map(topic => (
          <Link key={topic.id} to={`/topic/${topic.id}`} className="topic-card available">
            <span className="topic-icon">{topic.icon}</span>
            <span className="topic-name">{topic.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default SubjectDetail;
