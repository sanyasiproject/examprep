// Net marks for a test: marks per correct answer minus the penalty per wrong answer (skips score 0)
export const netScore = (correct, wrong, pos, neg) => Math.round((correct * pos - wrong * neg) * 100) / 100;

// Signed marks label, e.g. +2, −0.5, 0
export const formatMarks = (n) => (n > 0 ? `+${n}` : n < 0 ? `−${Math.abs(n)}` : '0');

const MARKING_KEY = 'examprep_marking';

// Last marking scheme chosen on Mock Test setup, or +1 / 0
export function loadMarking() {
  try {
    const m = JSON.parse(localStorage.getItem(MARKING_KEY));
    if (m && typeof m.pos === 'number' && typeof m.neg === 'number') return m;
  } catch { /* fall through */ }
  return { pos: 1, neg: 0 };
}

export function saveMarking(pos, neg) {
  try { localStorage.setItem(MARKING_KEY, JSON.stringify({ pos, neg })); } catch { /* storage unavailable */ }
}

// Score for display, with a real minus sign for negatives (e.g. −1.5)
export const showScore = (n) => (n < 0 ? `−${Math.abs(n)}` : `${n}`);
