import React, { useState } from 'react';
import { FileText, Zap, TrendingUp, CheckCircle, AlertCircle } from 'lucide-react';
import ResumeUpload from '../components/ResumeUpload';
import { analyzeResume } from '../services/resumeService';
import '../styles/ResumeAnalyzer.css';

const ResumeAnalyzer = () => {
  const [resumeText,  setResumeText]  = useState(null);
  const [analysis,    setAnalysis]    = useState(null);
  const [analyzing,   setAnalyzing]   = useState(false);
  const [error,       setError]       = useState(null);

  const handleResumeReady = async (text) => {
    setResumeText(text);
    setError(null);
    try {
      setAnalyzing(true);
      const result = await analyzeResume(text);
      setAnalysis(result);
    } catch (err) {
      setError('Could not analyze resume. Please try again.');
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="resume-analyzer">
      <div className="container">

        <div className="analyzer-header">
          <div className="analyzer-icon">
            <FileText size={28} />
          </div>
          <div>
            <h1>Resume Analyzer</h1>
            <p>Upload your resume and get AI-powered insights</p>
          </div>
        </div>

        <div className="analyzer-body">

          <div className="analyzer-left">
            <div className="analyzer-card">
              <h3>Upload Resume</h3>
              <ResumeUpload onResumeReady={handleResumeReady} />
            </div>

            {analyzing && (
              <div className="analyzing-state">
                <div className="analyzing-spinner" />
                <p>Analyzing your resume with AI...</p>
              </div>
            )}

            {error && (
              <div className="analyzer-error">
                <AlertCircle size={16} />
                <p>{error}</p>
              </div>
            )}
          </div>

          <div className="analyzer-right">
            {!analysis && !analyzing && (
              <div className="analyzer-placeholder">
                <Zap size={40} />
                <h3>Upload your resume to get</h3>
                <ul>
                  <li><CheckCircle size={14} /> Overall resume score</li>
                  <li><CheckCircle size={14} /> Key skills detected</li>
                  <li><CheckCircle size={14} /> Missing skills for your role</li>
                  <li><CheckCircle size={14} /> Improvement suggestions</li>
                  <li><CheckCircle size={14} /> Experience level detected</li>
                </ul>
              </div>
            )}

            {analysis && (
              <div className="analysis-result">

                <div className="result-score-card">
                  <p className="result-label">Overall Score</p>
                  <div className="score-circle">
                    <span className="score-number">{analysis.score}</span>
                    <span className="score-total">/100</span>
                  </div>
                  <div className="score-bar-track">
                    <div
                      className="score-bar-fill"
                      style={{ width: `${analysis.score}%` }}
                    />
                  </div>
                </div>

                {analysis.skills && analysis.skills.length > 0 && (
                  <div className="result-section">
                    <h4>
                      <TrendingUp size={15} />
                      Detected Skills
                    </h4>
                    <div className="result-tags">
                      {analysis.skills.map((s, i) => (
                        <span key={i} className="result-tag have">{s}</span>
                      ))}
                    </div>
                  </div>
                )}

                {analysis.missing_skills && analysis.missing_skills.length > 0 && (
                  <div className="result-section">
                    <h4>
                      <AlertCircle size={15} />
                      Skills to Add
                    </h4>
                    <div className="result-tags">
                      {analysis.missing_skills.map((s, i) => (
                        <span key={i} className="result-tag need">{s}</span>
                      ))}
                    </div>
                  </div>
                )}

                {analysis.suggestions && analysis.suggestions.length > 0 && (
                  <div className="result-section">
                    <h4>
                      <Zap size={15} />
                      Suggestions
                    </h4>
                    <ul className="suggestions-list">
                      {analysis.suggestions.map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {analysis.experience_level && (
                  <div className="result-section">
                    <h4>Experience Level</h4>
                    <span className="badge badge-purple">
                      {analysis.experience_level}
                    </span>
                  </div>
                )}

              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default ResumeAnalyzer;