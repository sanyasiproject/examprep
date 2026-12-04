// Read-only helpers for saved practice progress (written by usePracticeProgress)
const PREFIX = 'examprep_practice_';

export function readPracticeProgress(topicId) {
  try {
    const raw = localStorage.getItem(PREFIX + topicId);
    const p = raw ? JSON.parse(raw) : null;
    return { attempts: p?.attempts || {}, solved: p?.solved || [] };
  } catch {
    return { attempts: {}, solved: [] };
  }
}

// Topic ids that have any saved practice progress
export function topicsWithPracticeProgress() {
  try {
    return Object.keys(localStorage)
      .filter(k => k.startsWith(PREFIX) && k !== 'examprep_practice_page_size')
      .map(k => k.slice(PREFIX.length))
      .filter(id => {
        const p = readPracticeProgress(id);
        return Object.keys(p.attempts).length > 0 || p.solved.length > 0;
      });
  } catch {
    return [];
  }
}
