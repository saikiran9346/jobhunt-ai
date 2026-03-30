import React from 'react';
import { SearchX } from 'lucide-react';
import '../styles/EmptyState.css';

const EmptyState = ({ title, message }) => {
  return (
    <div className="empty-state">
      <div className="empty-icon">
        <SearchX size={40} />
      </div>
      <h3>{title}</h3>
      <p>{message}</p>
    </div>
  );
};

export default EmptyState;