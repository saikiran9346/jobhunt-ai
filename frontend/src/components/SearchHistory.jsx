import React from 'react';
import { History, X } from 'lucide-react';
import { useJobContext } from '../context/JobContext';
import useJobSearch from '../hooks/useJobSearch';
import '../styles/SearchHistory.css';

const SearchHistory = () => {
  const { searchHistory, clearHistory } = useJobContext();
  const { search } = useJobSearch();

  if (searchHistory.length === 0) return null;

  return (
    <div className="search-history">
      <div className="history-header">
        <div className="history-title">
          <History size={14} />
          <span>Recent Searches</span>
        </div>
        <button className="history-clear" onClick={clearHistory}>
          <X size={13} />
          Clear
        </button>
      </div>

      <div className="history-chips">
        {searchHistory.map((item, i) => (
          <button
            key={i}
            className="history-chip"
            onClick={() => search(item)}
          >
            <History size={11} />
            {item}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchHistory;