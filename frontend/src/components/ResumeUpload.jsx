import React, { useState, useRef } from 'react';
import { Upload, FileText, X, CheckCircle } from 'lucide-react';
import { uploadResume } from '../services/resumeService';
import '../styles/ResumeUpload.css';

const ResumeUpload = ({ onResumeReady }) => {
  const [file,       setFile]       = useState(null);
  const [uploading,  setUploading]  = useState(false);
  const [uploaded,   setUploaded]   = useState(false);
  const [error,      setError]      = useState(null);
  const [dragOver,   setDragOver]   = useState(false);
  const fileRef = useRef();

  const handleFile = async (selectedFile) => {
    if (!selectedFile) return;
    if (selectedFile.type !== 'application/pdf') {
      setError('Only PDF files are supported');
      return;
    }
    if (selectedFile.size > 5 * 1024 * 1024) {
      setError('File size must be under 5MB');
      return;
    }

    setFile(selectedFile);
    setError(null);

    try {
      setUploading(true);
      const resumeText = await uploadResume(selectedFile);
      setUploaded(true);
      onResumeReady && onResumeReady(resumeText);
    } catch (err) {
      setError('Upload failed. Please try again.');
      setUploaded(false);
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const handleRemove = () => {
    setFile(null);
    setUploaded(false);
    setError(null);
    fileRef.current.value = '';
  };

  return (
    <div className="resume-upload">
      {!file ? (
        <div
          className={`upload-zone ${dragOver ? 'drag-over' : ''}`}
          onClick={() => fileRef.current.click()}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
        >
          <Upload size={28} className="upload-icon" />
          <p className="upload-title">Drop your resume here</p>
          <p className="upload-sub">or click to browse — PDF only, max 5MB</p>
          <input
            ref={fileRef}
            type="file"
            accept=".pdf"
            style={{ display: 'none' }}
            onChange={(e) => handleFile(e.target.files[0])}
          />
        </div>
      ) : (
        <div className={`file-preview ${uploaded ? 'uploaded' : ''}`}>
          <div className="file-icon">
            {uploaded
              ? <CheckCircle size={22} className="check-icon" />
              : <FileText size={22} />
            }
          </div>
          <div className="file-info">
            <p className="file-name">{file.name}</p>
            <p className="file-size">
              {uploading
                ? 'Uploading...'
                : uploaded
                  ? 'Ready for analysis'
                  : `${(file.size / 1024).toFixed(1)} KB`
              }
            </p>
          </div>
          {!uploading && (
            <button className="file-remove" onClick={handleRemove}>
              <X size={16} />
            </button>
          )}
        </div>
      )}

      {error && <p className="upload-error">{error}</p>}
    </div>
  );
};

export default ResumeUpload;