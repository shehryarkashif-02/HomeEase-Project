// src/pages/employee/UploadDoc.jsx
import React from 'react';

export default function UploadDoc() {
  const handleFileUpload = () => {
    alert('Document uploaded successfully!');
  };

  return (
    <div className="upload-doc">
      <h2>Upload Your Documents</h2>
      <input type="file" id="file-upload" />
      <button onClick={handleFileUpload}>Upload</button>
    </div>
  );
}
