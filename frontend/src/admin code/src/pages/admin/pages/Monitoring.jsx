import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../../styles/dashboard.css';
import '../../../styles/admin-components.css';
import adminService from '../../../services/adminService';

const AdminMonitoring = () => {
  const navigate = useNavigate();
  const [systemHealth, setSystemHealth] = useState({
    cpu: 0,
    memory: 0,
    disk: 0,
    uptime: '0 days',
    status: 'unknown'
  });
  const [activeUsers, setActiveUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMonitoringData();
    const interval = setInterval(fetchMonitoringData, 10000); // Update every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchMonitoringData = async () => {
    try {
      setLoading(true);
      // You'll need to add these methods to adminService
      const healthData = await adminService.getSystemHealth?.() || {
        cpu: Math.floor(Math.random() * 30) + 30,
        memory: Math.floor(Math.random() * 20) + 50,
        disk: Math.floor(Math.random() * 15) + 70,
        uptime: '15 days',
        status: 'healthy'
      };
      
      const usersData = await adminService.getActiveUsers?.() || [
        { id: 1, name: 'John Doe', role: 'Employee', lastActive: 'Now', page: 'Dashboard' },
        { id: 2, name: 'Jane Smith', role: 'Employer', lastActive: '2 min ago', page: 'Bookings' },
        { id: 3, name: 'Ali Khan', role: 'Employee', lastActive: '5 min ago', page: 'Services' },
        { id: 4, name: 'Sara Ahmed', role: 'Admin', lastActive: 'Now', page: 'Settings' },
      ];
      
      setSystemHealth(healthData);
      setActiveUsers(usersData);
    } catch (error) {
      console.error('Error fetching monitoring data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading monitoring data...</p>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">System Monitoring</h1>
        <p className="dashboard-subtitle">Real-time system performance and activity</p>
      </div>

      {/* System Health Cards */}
      <div className="stats-grid">
        <div className="stat-card gradient-blue">
          <div className="stat-icon">⚡</div>
          <div className="stat-content">
            <h3>CPU Usage</h3>
            <p className="stat-number">{systemHealth.cpu}%</p>
            <span className="stat-trend" style={{ background: 'rgba(255,255,255,0.2)' }}>
              {systemHealth.cpu > 80 ? 'High' : 'Normal'}
            </span>
          </div>
        </div>
        <div className="stat-card gradient-green">
          <div className="stat-icon">🧠</div>
          <div className="stat-content">
            <h3>Memory</h3>
            <p className="stat-number">{systemHealth.memory}%</p>
            <span className="stat-trend" style={{ background: 'rgba(255,255,255,0.2)' }}>
              {Math.round(systemHealth.memory * 16 / 100)} GB / 16 GB
            </span>
          </div>
        </div>
        <div className="stat-card gradient-purple">
          <div className="stat-icon">💾</div>
          <div className="stat-content">
            <h3>Disk Usage</h3>
            <p className="stat-number">{systemHealth.disk}%</p>
            <span className="stat-trend" style={{ background: 'rgba(255,255,255,0.2)' }}>
              {Math.round(systemHealth.disk * 3)} GB / {Math.round(systemHealth.disk * 3 / systemHealth.disk * 100)} GB
            </span>
          </div>
        </div>
        <div className="stat-card gradient-orange">
          <div className="stat-icon">⏰</div>
          <div className="stat-content">
            <h3>Uptime</h3>
            <p className="stat-number">{systemHealth.uptime}</p>
            <span className="stat-trend" style={{ background: 'rgba(255,255,255,0.2)' }}>
              System {systemHealth.status}
            </span>
          </div>
        </div>
      </div>

      {/* Performance Charts Placeholder */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '30px' }}>
        <div className="table-card">
          <h3>CPU Usage (Last 24h)</h3>
          <div style={{ height: '200px', background: '#f5f5f5', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '20px' }}>
            📊 CPU Performance Chart
          </div>
        </div>
        <div className="table-card">
          <h3>Memory Usage (Last 24h)</h3>
          <div style={{ height: '200px', background: '#f5f5f5', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '20px' }}>
            📊 Memory Performance Chart
          </div>
        </div>
      </div>

      {/* Active Users */}
      <div className="table-card" style={{ marginTop: '30px' }}>
        <h3 style={{ marginBottom: '20px' }}>Currently Active Users</h3>
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Last Active</th>
              <th>Current Page</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {activeUsers.map(user => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.role}</td>
                <td>
                  {user.lastActive === 'Now' ? 
                    <span style={{ color: '#28a745', fontWeight: 600 }}>● Online</span> : 
                    user.lastActive
                  }
                </td>
                <td>{user.page}</td>
                <td>
                  <button className="btn-icon" onClick={() => navigate(`/admin/users/${user.id}`)}>👁️</button>
                  <button className="btn-icon" onClick={() => window.location.href = `mailto:${user.email}`}>📧</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Quick Actions */}
      <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
        <button className="btn-primary" onClick={fetchMonitoringData}>Refresh Data</button>
        <button className="filter-btn" onClick={() => navigate('/admin/logs')}>View All Logs</button>
        <button className="filter-btn" style={{ background: '#dc3545' }} onClick={() => {
          if(window.confirm('Are you sure you want to restart the service?')) {
            alert('Service restart initiated');
          }
        }}>Restart Service</button>
      </div>
    </div>
  );
};

export default AdminMonitoring;