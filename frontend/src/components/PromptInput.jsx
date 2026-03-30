import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import { useJobContext } from '../context/JobContext';
import useJobSearch from '../hooks/useJobSearch';
import '../styles/PromptInput.css';

const suggestions = [
  'Python backend internship, remote, no experience',
  'React developer job, Bangalore, fresher',
  'Data science internship, hybrid, 2024',
  'Full stack developer, 0-2 years, remote',
  'Machine learning engineer, entry level',
];

const PromptInput = () => {
  const [input, setInput] = useState('');
  const [focused, setFocused] = useState(false);
  const { searchHistory, clearHistory } = useJobContext();
  const { search, error } = useJobSearch();

  const handleSearch = () => {
    if (!input.trim()) return;
    search(input);
    setFocused(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch();
  };

  const handleChipClick = (text) => {
    setInput(text);
    search(text);
    setFocused(false);
  };

  const handleClear = () => {
    setInput('');
  };

  return (
    <div className="prompt-wrapper">

      <div className="prompt-heading">
        <h1>Find Your Dream Job <span>with AI</span></h1>
        <p>Describe what you're looking for in plain English — we'll find the best matches</p>
      </div>

      <div className={`prompt-box ${focused ? 'focused' : ''}`}>
        <Search className="prompt-icon" size={20} />

        <input
          type="text"
          className="prompt-input"
          placeholder='Try "Python backend internship, remote, no experience"'
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 200)}
          onKeyDown={handleKeyDown}
        />

        {input && (
          <button className="clear-btn" onClick={handleClear}>
            <X size={16} />
          </button>
        )}

        <button
          className="search-btn"
          onClick={handleSearch}
          disabled={!input.trim()}
        >
          Search Jobs
        </button>
      </div>

      {error && (
        <p className="prompt-error">{error}</p>
      )}

      {focused && searchHistory.length > 0 && (
        <div className="prompt-dropdown">
          <div className="dropdown-header">
            <span>Recent searches</span>
            <button onClick={clearHistory}>Clear all</button>
          </div>
          {searchHistory.map((item, i) => (
            <div
              key={i}
              className="dropdown-item"
              onClick={() => handleChipClick(item)}
            >
              <Search size={13} />
              {item}
            </div>
          ))}
        </div>
      )}

      <div className="prompt-suggestions">
        <span className="suggestions-label">Try:</span>
        {suggestions.map((s, i) => (
          <button
            key={i}
            className="suggestion-chip"
            onClick={() => handleChipClick(s)}
          >
            {s}
          </button>
        ))}
      </div>

    </div>
  );
};

export default PromptInput;