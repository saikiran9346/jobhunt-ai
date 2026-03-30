import React, { useState } from 'react';
import {
  MapPin, Clock, DollarSign, ExternalLink,
  Briefcase, Building2, ChevronDown, ChevronUp
} from 'lucide-react';
import SaveButton from './SaveButton';
import JDSummary from './JDSummary';
import MatchScore from './MatchScore';
import { useJobContext } from '../context/JobContext';
import '../styles/JobCard.css';

const JobCard = ({ job }) => {
  const [showSummary, setShowSummary] = useState(false);
  const { isJobSaved, saveJob, removeJob } = useJobContext();
  const saved = isJobSaved(job.id);

  const handleSaveToggle = () => {
    saved ? removeJob(job.id) : saveJob(job);
  };

  const getTypeColor = (type) => {
    if (!type) return 'badge-purple';
    const t = type.toLowerCase();
    if (t.includes('intern'))  return 'badge-yellow';
    if (t.includes('remote'))  return 'badge-green';
    if (t.includes('full'))    return 'badge-purple';
    return 'badge-purple';
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'Recently posted';
    const date = new Date(dateStr);
    const now  = new Date();
    const diff = Math.floor((now - date) / (1000 * 60 * 60 * 24));
    if (diff === 0) return 'Today';
    if (diff === 1) return 'Yesterday';
    if (diff < 7)  return `${diff} days ago`;
    if (diff < 30) return `${Math.floor(diff / 7)} weeks ago`;
    return `${Math.floor(diff / 30)} months ago`;
  };

  return (
    <div className={`job-card ${saved ? 'saved' : ''}`}>

      <div className="job-card-header">
        <div className="company-logo">
          {job.company_logo ? (
            <img src={job.company_logo} alt={job.company} />
          ) : (
            <span>{job.company?.charAt(0) || 'C'}</span>
          )}
        </div>

        <div className="job-card-title">
          <h3>{job.title}</h3>
          <div className="company-row">
            <Building2 size={13} />
            <span>{job.company}</span>
          </div>
        </div>

        <SaveButton saved={saved} onToggle={handleSaveToggle} />
      </div>

      <div className="job-card-meta">
        {job.location && (
          <span className="meta-item">
            <MapPin size={13} />
            {job.location}
          </span>
        )}
        {job.salary && (
          <span className="meta-item">
            <DollarSign size={13} />
            {job.salary}
          </span>
        )}
        {job.type && (
          <span className={`badge ${getTypeColor(job.type)}`}>
            <Briefcase size={11} />
            {job.type}
          </span>
        )}
        <span className="meta-item muted">
          <Clock size={13} />
          {formatDate(job.posted_date)}
        </span>
      </div>

      {job.description && (
        <p className="job-description">
          {job.description.slice(0, 160)}
          {job.description.length > 160 ? '...' : ''}
        </p>
      )}

      {job.skills && job.skills.length > 0 && (
        <div className="job-skills">
          {job.skills.slice(0, 5).map((skill, i) => (
            <span key={i} className="skill-tag">{skill}</span>
          ))}
        </div>
      )}

      <MatchScore job={job} />

      <div className="job-card-footer">
        <button
          className="summary-btn"
          onClick={() => setShowSummary(prev => !prev)}
        >
          {showSummary ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          {showSummary ? 'Hide Summary' : 'AI Summary'}
        </button>

        <a
          href={job.apply_url}
          target="_blank"
          rel="noreferrer"
          className="apply-btn"
        >
          Apply Now
          <ExternalLink size={14} />
        </a>
      </div>

      {showSummary && (
        <JDSummary
          jobDescription={job.description}
          jobId={job.id}
        />
      )}

    </div>
  );
};

export default JobCard;