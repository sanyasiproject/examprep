import { useState, useEffect } from 'react';
import { loadTopics } from '../data/topicLoaders';

// Loads topic data modules for the given ids; returns { data, loading }
export function useTopicData(ids) {
  const key = [...new Set(ids)].sort().join(',');
  const [state, setState] = useState({ key: null, data: {} });

  useEffect(() => {
    let cancelled = false;
    loadTopics(key ? key.split(',') : []).then(data => {
      if (!cancelled) setState({ key, data });
    });
    return () => { cancelled = true; };
  }, [key]);

  return { data: state.data, loading: state.key !== key };
}
