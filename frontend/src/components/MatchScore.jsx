import React from 'react';
import '../styles/MatchScore.css';

const MatchScore = ({ job }) => {
  const score = job.match_score;
  if (!score) return null;

  const getColor = (s) => {
    if (s >= 80) return 'high';
    if (s >= 50) return 'medium';
    return 'low';
  };

  return (
    <div className="match-score">
      <span className="match-label">Match Score</span>
      <div className="match-bar-wrap">
        <div
          className={`match-bar ${getColor(score)}`}
          style={{ width: `${score}%` }}
        />
      </div>
      <span className={`match-pct ${getColor(score)}`}>{score}%</span>
    </div>
  );
};

export default MatchScore;