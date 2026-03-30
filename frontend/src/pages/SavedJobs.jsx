import React from 'react';
import { BookmarkX } from 'lucide-react';
import JobCard from '../components/JobCard';
import EmptyState from '../components/EmptyState';
import { useJobContext } from '../context/JobContext';
import '../styles/SavedJobs.css';

const SavedJobs = () => {
  const { savedJobs } = useJobContext();

  return (
    <div className="saved-jobs">
      <div className="container">

        <div className="saved-header">
          <div>
            <h1>Saved Jobs</h1>
            <p>{savedJobs.length} job{savedJobs.length !== 1 ? 's' : ''} saved</p>
          </div>
          {savedJobs.length > 0 && (
            <div className="saved-badge">
              <BookmarkX size={16} />
              Click bookmark on any card to remove
            </div>
          )}
        </div>

        {savedJobs.length === 0 ? (
          <EmptyState
            title="No saved jobs yet"
            message="Search for jobs and click the bookmark icon to save them here"
          />
        ) : (
          <div className="saved-grid">
            {savedJobs.map(job => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default SavedJobs;