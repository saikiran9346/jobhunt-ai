import { useState } from 'react';
import { useJobContext } from '../context/JobContext';
import { searchJobs } from '../services/jobService';

const useJobSearch = () => {
  const {
    setSearchResults,
    setIsLoading,
    setSearchQuery,
    addToHistory
  } = useJobContext();

  const [error, setError] = useState(null);

  const search = async (query) => {
    if (!query.trim()) return;

    try {
      setIsLoading(true);
      setError(null);
      setSearchQuery(query);
      addToHistory(query);

      const results = await searchJobs(query);
      setSearchResults(results);
    } catch (err) {
      setError('Something went wrong. Please try again.');
      setSearchResults([]);
    } finally {
      setIsLoading(false);
    }
  };

  return { search, error };
};

export default useJobSearch;