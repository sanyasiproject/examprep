// Each topic is loaded on demand so its data ships as a separate chunk
export const topicLoaders = {
  'speed-time-distance': () => import('./speedTimeDistance'),
  'series': () => import('./seriesReasoning'),
  'blood-relations': () => import('./bloodRelations'),
  'coding-decoding': () => import('./codingDecoding'),
  'syllogism': () => import('./syllogism'),
  'inequality': () => import('./inequality'),
  'direction-sense': () => import('./directionSense'),
  'puzzles': () => import('./puzzles'),
  'seating-arrangement': () => import('./seatingArrangement'),
  'vocabulary': () => import('./vocabulary'),
  'simple-compound-interest': () => import('./simpleCompoundInterest'),
  'percentage': () => import('./percentage'),
  'profit-loss': () => import('./profitLoss'),
  'time-work': () => import('./timeWork'),
  'reading-comprehension': () => import('./readingComprehension'),
  'grammar': () => import('./grammar'),
  'sentence-correction': () => import('./sentenceCorrection'),
  'para-jumbles': () => import('./paraJumbles'),
  'cloze-test': () => import('./clozeTest'),
  'current-affairs': () => import('./currentAffairs'),
  'indian-history': () => import('./indianHistory'),
  'geography': () => import('./geography'),
  'indian-polity': () => import('./indianPolity'),
  'economy': () => import('./economy'),
  'science': () => import('./science'),
  'ratio-proportion': () => import('./ratioAndProportion'),
  'mixtures-alligations': () => import('./mixturesAlligations'),
  'probability': () => import('./probability'),
  'permutation-combination': () => import('./permutationCombination'),
  'pipes-cisterns': () => import('./pipesCisterns'),
  'number-system': () => import('./numberSystem'),
  'data-interpretation': () => import('./dataInterpretation'),
  'trigonometry': () => import('./trigonometry'),
  'algebra': () => import('./algebra'),
  'geometry': () => import('./geometry'),
  'partnership': () => import('./partnership'),
  'ages': () => import('./ages'),
  'average': () => import('./average'),
};

export const ALL_TOPIC_IDS = Object.keys(topicLoaders);

// Load the given topics; resolves to { topicId: module }
export function loadTopics(ids) {
  const valid = [...new Set(ids)].filter(id => topicLoaders[id]);
  return Promise.all(valid.map(id => topicLoaders[id]().then(mod => [id, mod])))
    .then(entries => Object.fromEntries(entries));
}
