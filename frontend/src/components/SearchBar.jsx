import React, { useState } from 'react';
import { Filter, X } from 'lucide-react';
import { useJobContext } from '../context/JobContext';
import '../styles/SearchBar.css';

const jobTypes   = ['All', 'Internship', 'Full Time', 'Part Time', 'Remote', 'Hybrid'];
const experience = ['All', 'Fresher', '0-1 years', '1-3 years', '3-5 years'];
const sortBy     = ['Relevance', 'Newest', 'Salary High', 'Salary Low'];

const SearchBar = () => {
  const { searchResults } = useJobContext();
  const [selectedType, setSelectedType]   = useState('All');
  const [selectedExp,  setSelectedExp]    = useState('All');
  const [selectedSort, setSelectedSort]   = useState('Relevance');
  const [showFilters,  setShowFilters]    = useState(false);

  if (searchResults.length === 0) return null;

  const handleReset = () => {
    setSelectedType('All');
    setSelectedExp('All');
    setSelectedSort('Relevance');
  };

  const hasFilters =
    selectedType !== 'All' ||
    selectedExp  !== 'All' ||
    selectedSort !== 'Relevance';

  return (
    <div className="searchbar-wrapper">
      <div className="container">

        <div className="searchbar-top">
          <div className="sort-row">
            <span className="filter-label">Sort by:</span>
            {sortBy.map(s => (
              <button
                key={s}
                className={`sort-btn ${selectedSort === s ? 'active' : ''}`}
                onClick={() => setSelectedSort(s)}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="searchbar-actions">
            {hasFilters && (
              <button className="reset-btn" onClick={handleReset}>
                <X size={13} />
                Reset
              </button>
            )}
            <button
              className={`filter-toggle ${showFilters ? 'active' : ''}`}
              onClick={() => setShowFilters(prev => !prev)}
            >
              <Filter size={14} />
              Filters
              {hasFilters && <span className="filter-dot" />}
            </button>
          </div>
        </div>

        {showFilters && (
          <div className="filter-panel">
            <div className="filter-group">
              <span className="filter-label">Job Type:</span>
              <div className="filter-chips">
                {jobTypes.map(t => (
                  <button
                    key={t}
                    className={`filter-chip ${selectedType === t ? 'active' : ''}`}
                    onClick={() => setSelectedType(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <span className="filter-label">Experience:</span>
              <div className="filter-chips">
                {experience.map(e => (
                  <button
                    key={e}
                    className={`filter-chip ${selectedExp === e ? 'active' : ''}`}
                    onClick={() => setSelectedExp(e)}
                  >
                    {e}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default SearchBar;