import React from 'react';
import '../styles/Loader.css';

const Loader = () => {
  return (
    <div className="loader-wrapper">
      <div className="loader-content">
        <div className="loader-spinner">
          <div></div>
          <div></div>
          <div></div>
          <div></div>
        </div>
        <p className="loader-text">Finding the best jobs for you...</p>
        <span className="loader-sub">Searching across multiple platforms</span>
      </div>
    </div>
  );
};

export default Loader;