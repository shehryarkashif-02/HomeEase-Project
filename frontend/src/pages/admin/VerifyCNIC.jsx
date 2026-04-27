// src/pages/admin/VerifyCNIC.jsx
import React, { useState } from 'react';
import Layout from '../../components/Layout';

const VerifyCNIC = () => {
  const [cnic, setCnic] = useState('');

  const handleVerification = () => {
    console.log(`Verifying CNIC: ${cnic}`);
    // Add CNIC verification logic here
  };

  return (
    <Layout>
      <h1>Verify CNIC</h1>
      <input
        type="text"
        value={cnic}
        onChange={(e) => setCnic(e.target.value)}
        placeholder="Enter CNIC"
      />
      <button onClick={handleVerification}>Verify CNIC</button>
    </Layout>
  );
};

export default VerifyCNIC;
