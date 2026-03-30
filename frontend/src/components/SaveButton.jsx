import React from 'react';
import { Bookmark, BookmarkCheck } from 'lucide-react';
import '../styles/SaveButton.css';

const SaveButton = ({ saved, onToggle }) => {
  return (
    <button
      className={`save-btn ${saved ? 'saved' : ''}`}
      onClick={onToggle}
      title={saved ? 'Remove from saved' : 'Save job'}
    >
      {saved
        ? <BookmarkCheck size={18} />
        : <Bookmark size={18} />
      }
    </button>
  );
};

export default SaveButton;