import React from 'react';
import JobCard from './JobCard';
import Loader from './Loader';
import EmptyState from './EmptyState';
import { useJobContext } from '../context/JobContext';
import '../styles/JobGrid.css';

const JobGrid = () => {
  const { searchResults, isLoading, searchQuery } = useJobContext();

  if (isLoading) return <Loader />;

  if (!searchQuery) return null;

  if (searchResults.length === 0) {
    return (
      <EmptyState
        title="No jobs found"
        message="Try a different search — be more specific about your role, location or experience level"
      />
    );
  }

  return (
    <div className="job-grid-wrapper">
      <div className="job-grid-header">
        <h2>
          Found <span>{searchResults.length}</span> jobs
        </h2>
        <p>Results for "{searchQuery}"</p>
      </div>

      <div className="job-grid">
        {searchResults.map(job => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </div>
  );
};

export default JobGrid;