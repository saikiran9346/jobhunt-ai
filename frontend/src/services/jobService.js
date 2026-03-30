import api from './api';

export const searchJobs = async (query) => {
  const response = await api.post('/search', { query });
  return response.data.jobs;
};

export const summarizeJD = async (jobDescription) => {
  const response = await api.post('/summarize', {
    job_description: jobDescription
  });
  return response.data.summary;
};

export const getMatchScore = async (jobDescription, resumeText) => {
  const response = await api.post('/match', {
    job_description: jobDescription,
    resume_text: resumeText
  });
  return response.data;
};