// src/pages/admin/Settings.jsx
import React, { useState } from 'react';
import Layout from '../../components/Layout';

const Settings = () => {
  const [setting, setSetting] = useState('default');

  const handleSettingChange = (e) => {
    setSetting(e.target.value);
  };

  return (
    <Layout>
      <h1>Settings</h1>
      <div>
        <label>Choose Setting:</label>
        <select value={setting} onChange={handleSettingChange}>
          <option value="default">Default</option>
          <option value="custom">Custom</option>
        </select>
      </div>
    </Layout>
  );
};

export default Settings;
