import api from './api';

export const uploadResume = async (file) => {
  const formData = new FormData();
  formData.append('file', file);

  const response = await api.post('/resume/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return response.data.resume_text;
};

export const analyzeResume = async (resumeText) => {
  const response = await api.post('/resume/analyze', {
    resume_text: resumeText
  });
  return response.data;
};