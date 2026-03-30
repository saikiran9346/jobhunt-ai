import React, { useState, useEffect } from 'react';
import { Loader2, Sparkles } from 'lucide-react';
import { summarizeJD } from '../services/jobService';
import '../styles/JDSummary.css';

const JDSummary = ({ jobDescription, jobId }) => {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]   = useState(null);

 useEffect(() => {
  const cached = sessionStorage.getItem(`summary_${jobId}`);
  if (cached) {
    setSummary(JSON.parse(cached));
    return;
  }
  fetchSummary();
// eslint-disable-next-line react-hooks/exhaustive-deps
}, [jobId]);

  const fetchSummary = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await summarizeJD(jobDescription);
      setSummary(result);
      sessionStorage.setItem(`summary_${jobId}`, JSON.stringify(result));
    } catch (err) {
      setError('Could not generate summary. Try again.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <div className="jd-summary loading">
      <Loader2 size={16} className="spin" />
      <span>Generating AI summary...</span>
    </div>
  );

  if (error) return (
    <div className="jd-summary error">
      <span>{error}</span>
      <button onClick={fetchSummary}>Retry</button>
    </div>
  );

  if (!summary) return null;

  return (
    <div className="jd-summary">
      <div className="jd-summary-header">
        <Sparkles size={15} />
        <span>AI Summary</span>
      </div>

      <div className="jd-summary-body">
        {summary.role_summary && (
          <div className="summary-section">
            <p className="summary-label">Role</p>
            <p className="summary-value">{summary.role_summary}</p>
          </div>
        )}

        {summary.skills && summary.skills.length > 0 && (
          <div className="summary-section">
            <p className="summary-label">Key Skills</p>
            <div className="summary-tags">
              {summary.skills.map((s, i) => (
                <span key={i} className="summary-tag">{s}</span>
              ))}
            </div>
          </div>
        )}

        {summary.experience && (
          <div className="summary-section">
            <p className="summary-label">Experience</p>
            <p className="summary-value">{summary.experience}</p>
          </div>
        )}

        {summary.salary && (
          <div className="summary-section">
            <p className="summary-label">Salary / Perks</p>
            <p className="summary-value">{summary.salary}</p>
          </div>
        )}

        {summary.red_flags && (
          <div className="summary-section red-flag">
            <p className="summary-label">Red Flags</p>
            <p className="summary-value">{summary.red_flags}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default JDSummary;