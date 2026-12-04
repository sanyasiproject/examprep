import { useState, useEffect, useCallback } from 'react';

const PAGE_SIZE_KEY = 'examprep_practice_page_size';
export const PAGE_SIZES = [10, 20, 50, 100];

const progressKey = (topicId) => `examprep_practice_${topicId}`;

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch { return fallback; }
}

function writeJson(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ }
}

const emptyProgress = () => ({ attempts: {}, solved: [] });

// Per-topic practice progress: chosen option per question and the solved list, saved in localStorage
export function usePracticeProgress(topicId) {
  const [progress, setProgress] = useState(() => readJson(progressKey(topicId), emptyProgress()));
  const [pageSize, setPageSizeState] = useState(() => {
    const saved = readJson(PAGE_SIZE_KEY, 10);
    return PAGE_SIZES.includes(saved) ? saved : 10;
  });

  useEffect(() => {
    setProgress(readJson(progressKey(topicId), emptyProgress()));
  }, [topicId]);

  const update = useCallback((fn) => {
    setProgress(prev => {
      const next = fn(prev);
      writeJson(progressKey(topicId), next);
      return next;
    });
  }, [topicId]);

  const answer = useCallback((id, optIdx) => update(p => (
    p.attempts[id] !== undefined ? p : { ...p, attempts: { ...p.attempts, [id]: optIdx } }
  )), [update]);

  const reset = useCallback((id) => update(p => {
    const attempts = { ...p.attempts };
    delete attempts[id];
    return { ...p, attempts };
  }), [update]);

  const moveToSolved = useCallback((ids) => update(p => (
    { ...p, solved: [...new Set([...p.solved, ...ids])] }
  )), [update]);

  const moveToPractice = useCallback((id) => update(p => {
    const attempts = { ...p.attempts };
    delete attempts[id];
    return { attempts, solved: p.solved.filter(s => s !== id) };
  }), [update]);

  const setPageSize = useCallback((size) => {
    setPageSizeState(size);
    writeJson(PAGE_SIZE_KEY, size);
  }, []);

  return { attempts: progress.attempts, solved: progress.solved, answer, reset, moveToSolved, moveToPractice, pageSize, setPageSize };
}
