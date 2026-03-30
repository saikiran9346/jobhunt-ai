import React, { useState } from 'react';
import { Zap, ChevronDown, ChevronUp } from 'lucide-react';
import '../styles/SkillsGap.css';

const SkillsGap = ({ requiredSkills, userSkills }) => {
  const [expanded, setExpanded] = useState(false);

  if (!requiredSkills || requiredSkills.length === 0) return null;

  const userSkillsLower = (userSkills || []).map(s => s.toLowerCase());

  const matched = requiredSkills.filter(s =>
    userSkillsLower.includes(s.toLowerCase())
  );
  const missing = requiredSkills.filter(s =>
    !userSkillsLower.includes(s.toLowerCase())
  );

  const matchPct = Math.round((matched.length / requiredSkills.length) * 100);

  return (
    <div className="skills-gap">
      <div
        className="skills-gap-header"
        onClick={() => setExpanded(prev => !prev)}
      >
        <div className="skills-gap-title">
          <Zap size={14} />
          <span>Skills Gap</span>
          <span className={`gap-pct ${matchPct >= 70 ? 'good' : matchPct >= 40 ? 'ok' : 'poor'}`}>
            {matchPct}% match
          </span>
        </div>
        {expanded
          ? <ChevronUp size={14} />
          : <ChevronDown size={14} />
        }
      </div>

      {expanded && (
        <div className="skills-gap-body">
          {matched.length > 0 && (
            <div className="skills-section">
              <p className="skills-section-label you-have">
                You have ({matched.length})
              </p>
              <div className="skills-list">
                {matched.map((s, i) => (
                  <span key={i} className="skill-pill have">{s}</span>
                ))}
              </div>
            </div>
          )}

          {missing.length > 0 && (
            <div className="skills-section">
              <p className="skills-section-label you-need">
                You need ({missing.length})
              </p>
              <div className="skills-list">
                {missing.map((s, i) => (
                  <span key={i} className="skill-pill need">{s}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SkillsGap;