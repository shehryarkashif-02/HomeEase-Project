// src/pages/admin/VerifyDocs.jsx
import React, { useState } from 'react';
import Layout from '../../components/Layout';

const VerifyDocs = () => {
  const [document, setDocument] = useState('');

  const handleVerification = () => {
    console.log(`Verifying document: ${document}`);
    // Add document verification logic here
  };

  return (
    <Layout>
      <h1>Verify Documents</h1>
      <input
        type="text"
        value={document}
        onChange={(e) => setDocument(e.target.value)}
        placeholder="Enter Document ID"
      />
      <button onClick={handleVerification}>Verify Document</button>
    </Layout>
  );
};

export default VerifyDocs;
