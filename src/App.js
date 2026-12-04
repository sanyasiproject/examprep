import React, { useEffect, lazy, Suspense } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Subjects from './pages/Subjects';
import SubjectDetail from './pages/SubjectDetail';

const TopicPage = lazy(() => import('./pages/TopicPage'));
const FavoritesPage = lazy(() => import('./pages/FavoritesPage'));
const MockTestPage = lazy(() => import('./pages/MockTestPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const SearchPage = lazy(() => import('./pages/SearchPage'));
const PapersPage = lazy(() => import('./pages/PapersPage'));
const RevisePage = lazy(() => import('./pages/RevisePage'));

function Loading() {
  return (
    <div className="loading-container">
      <div className="loading-spinner"></div>
      <span className="loading-text">Loading...</span>
    </div>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function NotFound() {
  return (
    <div style={{ maxWidth: 600, margin: '80px auto', padding: '0 24px', textAlign: 'center' }}>
      <h1 style={{ fontSize: '4rem', marginBottom: 8, color: 'var(--primary)' }}>404</h1>
      <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: 24 }}>Page not found</p>
      <Link to="/" style={{ color: 'var(--primary-light)', fontSize: '1rem' }}>&larr; Back to Home</Link>
    </div>
  );
}

function App() {
  return (
    <div>
      <ScrollToTop />
      <Navbar />
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/subjects" element={<Subjects />} />
          <Route path="/subjects/:subjectId" element={<SubjectDetail />} />
          <Route path="/topic/:topicId" element={<TopicPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/mock-test" element={<MockTestPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/papers" element={<PapersPage />} />
          <Route path="/revise" element={<RevisePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </div>
  );
}

export default App;
