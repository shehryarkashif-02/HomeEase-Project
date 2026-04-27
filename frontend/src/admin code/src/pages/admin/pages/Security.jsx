import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../../styles/dashboard.css';
import '../../../styles/admin-components.css';
import adminService from '../../../services/adminService';

const AdminSecurity = () => {
  const navigate = useNavigate();
  const [securityLogs, setSecurityLogs] = useState([]);
  const [blockedIPs, setBlockedIPs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    loginAttempts: 1284,
    blockedCount: 0,
    securityScore: 85,
    auditEvents: 342
  });

  useEffect(() => {
    fetchSecurityData();
    const interval = setInterval(fetchSecurityData, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchSecurityData = async () => {
    try {
      setLoading(true);
      const logsData = await adminService.getSecurityLogs();
      setSecurityLogs(logsData);
      
      // You'll need to add this method
      const ipsData = await adminService.getBlockedIPs?.() || [
        { ip: '192.168.1.200', reason: 'Brute force attempt', blockedSince: '2026-02-14' },
        { ip: '192.168.1.201', reason: 'Suspicious activity', blockedSince: '2026-02-13' },
        { ip: '192.168.1.202', reason: 'Multiple failed logins', blockedSince: '2026-02-12' },
      ];
      setBlockedIPs(ipsData);
      
      setStats(prev => ({
        ...prev,
        blockedCount: ipsData.length
      }));
    } catch (error) {
      console.error('Error fetching security data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading security data...</p>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Security Dashboard</h1>
        <p className="dashboard-subtitle">Monitor security events and threats</p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card gradient-blue" onClick={() => navigate('/admin/security/logs')} style={{ cursor: 'pointer' }}>
          <div className="stat-icon">🔐</div>
          <div className="stat-content">
            <h3>Login Attempts</h3>
            <p className="stat-number">{stats.loginAttempts.toLocaleString()}</p>
            <small>Today: 156</small>
          </div>
        </div>
        <div className="stat-card gradient-orange" onClick={() => navigate('/admin/security/blocked')} style={{ cursor: 'pointer' }}>
          <div className="stat-icon">🚫</div>
          <div className="stat-content">
            <h3>Blocked IPs</h3>
            <p className="stat-number">{stats.blockedCount}</p>
            <small>+2 today</small>
          </div>
        </div>
        <div className="stat-card gradient-green" onClick={() => navigate('/admin/security/score')} style={{ cursor: 'pointer' }}>
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>Security Score</h3>
            <p className="stat-number">{stats.securityScore}%</p>
            <small>Good</small>
          </div>
        </div>
        <div className="stat-card gradient-purple" onClick={() => navigate('/admin/audit')} style={{ cursor: 'pointer' }}>
          <div className="stat-icon">📋</div>
          <div className="stat-content">
            <h3>Audit Events</h3>
            <p className="stat-number">{stats.auditEvents}</p>
            <small>Last 24h</small>
          </div>
        </div>
      </div>

      {/* Security Logs */}
      <div className="table-card" style={{ marginTop: '30px' }}>
        <h3 style={{ marginBottom: '20px' }}>Recent Security Events</h3>
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Event</th>
              <th>IP Address</th>
              <th>Time</th>
              <th>Severity</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {securityLogs.length > 0 ? securityLogs.map(log => (
              <tr key={log.id}>
                <td>{log.event || log.description}</td>
                <td>{log.ip}</td>
                <td>{log.time}</td>
                <td>
                  <span className={`status ${log.severity}`}>
                    {log.severity}
                  </span>
                </td>
                <td>
                  <button className="btn-icon" title="View Details">👁️</button>
                  <button className="btn-icon" title="Block IP">🚫</button>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '40px' }}>
                  No security events found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Blocked IPs */}
      <div className="table-card" style={{ marginTop: '30px' }}>
        <h3 style={{ marginBottom: '20px' }}>Blocked IP Addresses</h3>
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>IP Address</th>
              <th>Reason</th>
              <th>Blocked Since</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {blockedIPs.length > 0 ? blockedIPs.map((ip, index) => (
              <tr key={index}>
                <td>{ip.ip}</td>
                <td>{ip.reason}</td>
                <td>{ip.blockedSince}</td>
                <td>
                  <button className="btn-icon" title="Unblock">🔓</button>
                  <button className="btn-icon" title="View Logs">📋</button>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan="4" style={{ textAlign: 'center', padding: '40px' }}>
                  No blocked IPs
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Security Actions */}
      <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
        <button className="btn-primary" onClick={() => alert('Security scan started')}>Run Security Scan</button>
        <button className="filter-btn" onClick={() => navigate('/admin/audit')}>View Audit Logs</button>
        <button className="filter-btn" style={{ background: '#dc3545' }} onClick={() => {
          if(window.confirm('Are you sure you want to lockdown the system?')) {
            alert('System lockdown initiated');
          }
        }}>Lockdown System</button>
      </div>
    </div>
  );
};

export default AdminSecurity;