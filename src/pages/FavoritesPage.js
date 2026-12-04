import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as speedTimeDistanceData from '../data/speedTimeDistance';
import * as seriesReasoningData from '../data/seriesReasoning';
import * as bloodRelationsData from '../data/bloodRelations';
import * as codingDecodingData from '../data/codingDecoding';
import * as syllogismData from '../data/syllogism';
import * as inequalityData from '../data/inequality';
import * as directionSenseData from '../data/directionSense';
import * as puzzlesData from '../data/puzzles';
import * as seatingArrangementData from '../data/seatingArrangement';
import * as vocabularyData from '../data/vocabulary';
import * as readingComprehensionData from '../data/readingComprehension';
import * as grammarData from '../data/grammar';
import * as sentenceCorrectionData from '../data/sentenceCorrection';
import * as paraJumblesData from '../data/paraJumbles';
import * as clozeTestData from '../data/clozeTest';
import * as currentAffairsData from '../data/currentAffairs';
import * as indianHistoryData from '../data/indianHistory';
import * as geographyData from '../data/geography';
import * as indianPolityData from '../data/indianPolity';
import * as economyData from '../data/economy';
import * as scienceData from '../data/science';
import * as ratioAndProportionData from '../data/ratioAndProportion';
import * as mixturesAlligationsData from '../data/mixturesAlligations';
import * as probabilityData from '../data/probability';
import * as permutationCombinationData from '../data/permutationCombination';
import * as pipesCisternsData from '../data/pipesCisterns';
import * as numberSystemData from '../data/numberSystem';
import * as dataInterpretationData from '../data/dataInterpretation';
import * as trigonometryData from '../data/trigonometry';
import * as algebraData from '../data/algebra';
import * as geometryData from '../data/geometry';
import * as partnershipData from '../data/partnership';
import * as agesData from '../data/ages';
import * as averageData from '../data/average';
import * as simpleCompoundInterestData from '../data/simpleCompoundInterest';
import * as percentageData from '../data/percentage';
import * as profitLossData from '../data/profitLoss';
import * as timeWorkData from '../data/timeWork';
import './TopicPage.css';

const FAVORITES_KEY = 'examprep_favorites';

const topicDataMap = {
  'speed-time-distance': speedTimeDistanceData,
  'series': seriesReasoningData,
  'blood-relations': bloodRelationsData,
  'coding-decoding': codingDecodingData,
  'syllogism': syllogismData,
  'inequality': inequalityData,
  'direction-sense': directionSenseData,
  'puzzles': puzzlesData,
  'seating-arrangement': seatingArrangementData,
  'vocabulary': vocabularyData,
  'reading-comprehension': readingComprehensionData,
  'grammar': grammarData,
  'sentence-correction': sentenceCorrectionData,
  'para-jumbles': paraJumblesData,
  'cloze-test': clozeTestData,
  'current-affairs': currentAffairsData,
  'indian-history': indianHistoryData,
  'geography': geographyData,
  'indian-polity': indianPolityData,
  'economy': economyData,
  'science': scienceData,
  'ratio-proportion': ratioAndProportionData,
  'mixtures-alligations': mixturesAlligationsData,
  'probability': probabilityData,
  'permutation-combination': permutationCombinationData,
  'pipes-cisterns': pipesCisternsData,
  'number-system': numberSystemData,
  'data-interpretation': dataInterpretationData,
  'trigonometry': trigonometryData,
  'algebra': algebraData,
  'geometry': geometryData,
  'partnership': partnershipData,
  'ages': agesData,
  'average': averageData,
  'simple-compound-interest': simpleCompoundInterestData,
  'percentage': percentageData,
  'profit-loss': profitLossData,
  'time-work': timeWorkData,
};

function parseKey(key) {
  const lastUnderscore = key.lastIndexOf('_');
  const beforeLast = key.substring(0, lastUnderscore);
  const qId = parseInt(key.substring(lastUnderscore + 1), 10);
  const sectionUnderscore = beforeLast.lastIndexOf('_');
  const topicId = beforeLast.substring(0, sectionUnderscore);
  const section = beforeLast.substring(sectionUnderscore + 1);
  return { topicId, section, qId };
}

function lookupQuestion(key) {
  const { topicId, section, qId } = parseKey(key);
  const data = topicDataMap[topicId];
  if (!data) return null;
  const questions = section === 'easy' ? data.easyMcqQuestions : data.mcqQuestions;
  if (!questions) return null;
  const q = questions.find(q => q.id === qId);
  if (!q) return null;
  return { ...q, topicId, section, key };
}

function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');
  } catch { return []; }
}

function FavoritesPage() {
  const [favKeys, setFavKeys] = useState(getFavorites);
  const [filter, setFilter] = useState('all');
  const [mcqState, setMcqState] = useState({});

  useEffect(() => {
    const handler = () => setFavKeys(getFavorites());
    window.addEventListener('storage', handler);
    return () => window.removeEventListener('storage', handler);
  }, []);

  const allFavs = favKeys.map(lookupQuestion).filter(Boolean);
  const topics = [...new Set(allFavs.map(f => f.topicId))];
  const filtered = filter === 'all' ? allFavs : allFavs.filter(f => f.topicId === filter);

  const removeFavorite = (key) => {
    const updated = favKeys.filter(k => k !== key);
    if (updated.length === 0) {
      localStorage.removeItem(FAVORITES_KEY);
    } else {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
    }
    setFavKeys(updated);
  };

  const removeAll = () => {
    localStorage.removeItem(FAVORITES_KEY);
    setFavKeys([]);
    setMcqState({});
  };

  const handleSelect = (key, optIndex) => {
    if (mcqState[key]?.locked) return;
    setMcqState(prev => ({ ...prev, [key]: { selected: optIndex, locked: false } }));
  };

  const handleSubmit = (key, correctIndex) => {
    setMcqState(prev => ({
      ...prev,
      [key]: { ...prev[key], locked: true, isCorrect: prev[key]?.selected === correctIndex }
    }));
  };

  const getDifficultyColor = (d) => {
    switch(d) {
      case 'Easy': return '#22c55e';
      case 'Medium': return '#f59e0b';
      case 'Hard': return '#f97316';
      case 'Very Hard': return '#ef4444';
      default: return '#94a3b8';
    }
  };

  const renderContent = (text) => {
    if (!text) return null;
    return text.split('\n').map((line, i) => {
      let processed = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      if (line.startsWith('- ')) return <li key={i} className="content-li" dangerouslySetInnerHTML={{ __html: processed.slice(2) }} />;
      if (line.trim() === '') return <br key={i} />;
      return <p key={i} className="content-p" dangerouslySetInnerHTML={{ __html: processed }} />;
    });
  };

  const formatTopicName = (id) => id.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ');

  return (
    <div className="topic-page">
      <div className="tp-header">
        <Link to="/subjects" className="back-link">← Subjects</Link>
        <h1>Favorites</h1>
        <p className="tp-subtitle">{allFavs.length} question{allFavs.length !== 1 ? 's' : ''} saved</p>
      </div>

      {allFavs.length === 0 ? (
        <div className="fav-empty">
          <p>No favorites yet. Tap the heart on any MCQ question to save it here.</p>
        </div>
      ) : (
        <>
          <div className="fav-toolbar">
            <div className="fav-filters">
              <button className={`fav-filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>
                All ({allFavs.length})
              </button>
              {topics.map(t => {
                const count = allFavs.filter(f => f.topicId === t).length;
                return (
                  <button key={t} className={`fav-filter-btn ${filter === t ? 'active' : ''}`} onClick={() => setFilter(t)}>
                    {formatTopicName(t)} ({count})
                  </button>
                );
              })}
            </div>
            <button className="btn-remove-all" onClick={removeAll}>Remove All</button>
          </div>

          {filtered.map(fav => {
            const qState = mcqState[fav.key];
            return (
              <div key={fav.key} className={`mcq-card ${qState?.locked ? (qState.isCorrect ? 'correct' : 'incorrect') : ''}`}>
                <div className="mcq-header">
                  <span className="fav-topic-badge">{formatTopicName(fav.topicId)}</span>
                  <span className="difficulty-badge" style={{ background: getDifficultyColor(fav.difficulty) + '20', color: getDifficultyColor(fav.difficulty) }}>
                    {fav.difficulty}
                  </span>
                  <button className="fav-btn active" onClick={() => removeFavorite(fav.key)} title="Remove from favorites">
                    &#9829;
                  </button>
                </div>
                <p className="mcq-question">{fav.question}</p>
                <div className="mcq-options">
                  {fav.options.map((opt, i) => {
                    let optClass = 'mcq-option';
                    if (qState?.selected === i) optClass += ' selected';
                    if (qState?.locked) {
                      if (i === fav.correct) optClass += ' correct-answer';
                      else if (qState.selected === i) optClass += ' wrong-answer';
                    }
                    return (
                      <button
                        key={i}
                        className={optClass}
                        onClick={() => handleSelect(fav.key, i)}
                        disabled={qState?.locked}
                      >
                        <span className="opt-letter">{String.fromCharCode(65 + i)}</span>
                        <span className="opt-text">{opt}</span>
                      </button>
                    );
                  })}
                </div>
                {!qState?.locked && qState?.selected !== undefined && (
                  <button className="btn-check" onClick={() => handleSubmit(fav.key, fav.correct)}>
                    Check Answer
                  </button>
                )}
                {qState?.locked && (
                  <div className={`mcq-explanation ${qState.isCorrect ? 'correct' : 'incorrect'}`}>
                    <div className="explanation-header">
                      {qState.isCorrect ? '✅ Correct!' : '❌ Incorrect'}
                    </div>
                    <div className="explanation-body">
                      {renderContent(fav.explanation)}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </>
      )}
    </div>
  );
}

export default FavoritesPage;
