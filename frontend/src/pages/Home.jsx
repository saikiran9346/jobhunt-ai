import React from 'react';
import PromptInput from '../components/PromptInput';
import SearchBar from '../components/SearchBar';
import SearchHistory from '../components/SearchHistory';
import JobGrid from '../components/JobGrid';
import '../styles/Home.css';

const Home = () => {
  return (
    <div className="home">
      <PromptInput />
      <SearchHistory />
      <SearchBar />
      <JobGrid />
    </div>
  );
};

export default Home;