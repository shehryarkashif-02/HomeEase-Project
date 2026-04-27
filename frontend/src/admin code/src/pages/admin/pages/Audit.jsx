import React, { useState, useEffect } from 'react';
import '../../../styles/dashboard.css';
import '../../../styles/admin-components.css';

const AdminAudit = () => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    // Mock data
    setLogs([
      { id: 1, user: 'Admin', action: 'User approved', target: 'Ahmed Khan', ip: '192.168.1.100', timestamp: '2026-02-15 09:23:45', severity: 'info' },
      { id: 2, user: 'System', action: 'Contract created', target: '#CT-006', ip: 'System', timestamp: '2026-02-15 09:15:22', severity: 'info' },
      { id: 3, user: 'Admin', action: 'Payment processed', target: 'Rs. 5,000', ip: '192.168.1.101', timestamp: '2026-02-15 09:10:33', severity: 'success' },
      { id: 4, user: 'Unknown', action: 'Failed login attempt', target: 'john@example.com', ip: '192.168.1.200', timestamp: '2026-02-15 08:55:12', severity: 'warning' },
      { id: 5, user: 'Admin', action: 'Settings changed', target: 'Email notifications', ip: '192.168.1.100', timestamp: '2026-02-15 08:30:01', severity: 'warning' },
    ]);
  }, []);

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Audit Logs</h1>
        <p className="dashboard-subtitle">Track all system activities and changes</p>
      </div>

      {/* Filters */}
      <div className="filter-bar" style={{ marginTop: '20px' }}>
        <input type="text" placeholder="Search logs..." className="filter-input" />
        <select className="filter-select">
          <option>All Actions</option>
          <option>User Approved</option>
          <option>Contract Created</option>
          <option>Payment Processed</option>
          <option>Login Attempt</option>
        </select>
        <select className="filter-select">
          <option>All Severity</option>
          <option>Info</option>
          <option>Warning</option>
          <option>Success</option>
        </select>
        <input type="date" className="filter-input" style={{ maxWidth: '150px' }} />
        <button className="filter-btn">Apply Filters</button>
        <button className="btn-primary">Export Logs</button>
      </div>

      {/* Audit Logs Table */}
      <div className="table-card" style={{ marginTop: '30px' }}>
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>User</th>
              <th>Action</th>
              <th>Target</th>
              <th>IP Address</th>
              <th>Severity</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {logs.map(log => (
              <tr key={log.id}>
                <td>{log.timestamp}</td>
                <td>{log.user}</td>
                <td>{log.action}</td>
                <td>{log.target}</td>
                <td>{log.ip}</td>
                <td>
                  <span className={`status ${log.severity}`}>
                    {log.severity}
                  </span>
                </td>
                <td>
                  <button className="btn-icon">👁️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginTop: '30px' }}>
        <div className="stat-card gradient-blue" style={{ padding: '15px' }}>
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <h3>Total Events</h3>
            <p className="stat-number">1,284</p>
          </div>
        </div>
        <div className="stat-card gradient-orange" style={{ padding: '15px' }}>
          <div className="stat-icon">⚠️</div>
          <div className="stat-content">
            <h3>Warnings</h3>
            <p className="stat-number">23</p>
          </div>
        </div>
        <div className="stat-card gradient-green" style={{ padding: '15px' }}>
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>Success</h3>
            <p className="stat-number">1,045</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAudit;