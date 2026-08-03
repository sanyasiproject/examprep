import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <span className="logo-icon">🎓</span>
          <span className="logo-text">ExamPrep<span className="logo-highlight">Pro</span></span>
        </Link>
        <div className="nav-links">
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Home</Link>
          <Link to="/subjects" className={`nav-link ${location.pathname.startsWith('/subjects') || location.pathname.startsWith('/topic') ? 'active' : ''}`}>Subjects</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
