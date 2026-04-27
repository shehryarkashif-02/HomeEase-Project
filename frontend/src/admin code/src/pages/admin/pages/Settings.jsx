import React, { useState } from 'react';
import '../../../styles/dashboard.css';
import '../../../styles/admin-components.css';

const AdminSettings = () => {
  const [settings, setSettings] = useState({
    siteName: 'HomeEase',
    adminEmail: 'admin@homeease.com',
    maintenanceMode: false,
    registrationOpen: true,
    emailNotifications: true,
    twoFactorAuth: false,
    defaultUserRole: 'employee'
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings({
      ...settings,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Settings saved successfully!');
  };

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">System Settings</h1>
        <p className="dashboard-subtitle">Configure your application settings</p>
      </div>

      <div className="settings-container" style={{ maxWidth: '800px', marginTop: '30px' }}>
        <form onSubmit={handleSubmit}>
          {/* General Settings Card */}
          <div className="table-card" style={{ marginBottom: '20px' }}>
            <h3 style={{ marginBottom: '20px' }}>General Settings</h3>
            
            <div className="form-group" style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 600 }}>Site Name</label>
              <input
                type="text"
                name="siteName"
                value={settings.siteName}
                onChange={handleChange}
                className="filter-input"
                style={{ width: '100%' }}
              />
            </div>

            <div className="form-group" style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 600 }}>Admin Email</label>
              <input
                type="email"
                name="adminEmail"
                value={settings.adminEmail}
                onChange={handleChange}
                className="filter-input"
                style={{ width: '100%' }}
              />
            </div>

            <div className="form-group" style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 600 }}>Default User Role</label>
              <select
                name="defaultUserRole"
                value={settings.defaultUserRole}
                onChange={handleChange}
                className="filter-select"
                style={{ width: '100%' }}
              >
                <option value="employee">Employee</option>
                <option value="employer">Employer</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          </div>

          {/* Security Settings Card */}
          <div className="table-card" style={{ marginBottom: '20px' }}>
            <h3 style={{ marginBottom: '20px' }}>Security Settings</h3>

            <div className="toggle-switch" style={{ marginBottom: '15px', display: 'flex', alignItems: 'center' }}>
              <input
                type="checkbox"
                name="twoFactorAuth"
                checked={settings.twoFactorAuth}
                onChange={handleChange}
                id="twoFactorAuth"
                style={{ marginRight: '10px' }}
              />
              <label htmlFor="twoFactorAuth" style={{ fontWeight: 600 }}>Enable Two-Factor Authentication</label>
            </div>

            <div className="toggle-switch" style={{ marginBottom: '15px', display: 'flex', alignItems: 'center' }}>
              <input
                type="checkbox"
                name="emailNotifications"
                checked={settings.emailNotifications}
                onChange={handleChange}
                id="emailNotifications"
                style={{ marginRight: '10px' }}
              />
              <label htmlFor="emailNotifications" style={{ fontWeight: 600 }}>Email Notifications for Admins</label>
            </div>
          </div>

          {/* System Settings Card */}
          <div className="table-card" style={{ marginBottom: '20px' }}>
            <h3 style={{ marginBottom: '20px' }}>System Settings</h3>

            <div className="toggle-switch" style={{ marginBottom: '15px', display: 'flex', alignItems: 'center' }}>
              <input
                type="checkbox"
                name="maintenanceMode"
                checked={settings.maintenanceMode}
                onChange={handleChange}
                id="maintenanceMode"
                style={{ marginRight: '10px' }}
              />
              <label htmlFor="maintenanceMode" style={{ fontWeight: 600 }}>Maintenance Mode</label>
            </div>

            <div className="toggle-switch" style={{ marginBottom: '15px', display: 'flex', alignItems: 'center' }}>
              <input
                type="checkbox"
                name="registrationOpen"
                checked={settings.registrationOpen}
                onChange={handleChange}
                id="registrationOpen"
                style={{ marginRight: '10px' }}
              />
              <label htmlFor="registrationOpen" style={{ fontWeight: 600 }}>Open Registration</label>
            </div>
          </div>

          {/* Save Button */}
          <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
            <button type="submit" className="btn-primary">Save Settings</button>
            <button type="button" className="filter-btn" style={{ background: '#6c757d' }}>Reset to Default</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminSettings;