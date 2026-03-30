import React, { createContext, useContext, useState } from 'react';

const JobContext = createContext();

export const JobProvider = ({ children }) => {
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [savedJobs, setSavedJobs] = useState(
    JSON.parse(localStorage.getItem('savedJobs')) || []
  );
  const [searchHistory, setSearchHistory] = useState(
    JSON.parse(localStorage.getItem('searchHistory')) || []
  );

  const saveJob = (job) => {
    const already = savedJobs.find(j => j.id === job.id);
    if (already) return;
    const updated = [job, ...savedJobs];
    setSavedJobs(updated);
    localStorage.setItem('savedJobs', JSON.stringify(updated));
  };

  const removeJob = (jobId) => {
    const updated = savedJobs.filter(j => j.id !== jobId);
    setSavedJobs(updated);
    localStorage.setItem('savedJobs', JSON.stringify(updated));
  };

  const isJobSaved = (jobId) => {
    return savedJobs.some(j => j.id === jobId);
  };

  const addToHistory = (query) => {
    if (!query.trim()) return;
    const filtered = searchHistory.filter(h => h !== query);
    const updated = [query, ...filtered].slice(0, 8);
    setSearchHistory(updated);
    localStorage.setItem('searchHistory', JSON.stringify(updated));
  };

  const clearHistory = () => {
    setSearchHistory([]);
    localStorage.removeItem('searchHistory');
  };

  return (
    <JobContext.Provider value={{
      searchResults, setSearchResults,
      isLoading, setIsLoading,
      searchQuery, setSearchQuery,
      savedJobs,
      saveJob, removeJob, isJobSaved,
      searchHistory, addToHistory, clearHistory
    }}>
      {children}
    </JobContext.Provider>
  );
};

export const useJobContext = () => useContext(JobContext);