import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import "../../styles/dashboard.css";
import "../../styles/admin-components.css";
import "../../styles/admin-animation.css";
import adminService from '../../services/adminService';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  
  const [stats, setStats] = useState({
    totalUsers: 0,
    revenue: 0,
    activeBookings: 0,
    pendingApprovals: 0,
    userGrowth: 0,
    revenueGrowth: 0,
    bookingChange: 0,
    approvalChange: 0,
    approvedToday: 0,
    rejectedToday: 0,
    avgResponseTime: 0
  });
  
  const [pendingApprovals, setPendingApprovals] = useState([]);
  const [revenueData, setRevenueData] = useState([]);
  const [months, setMonths] = useState([]);
  const [recentActivity, setRecentActivity] = useState([]);
  const [contracts, setContracts] = useState([]);
  const [securityLogs, setSecurityLogs] = useState([]);
  const [liveTracking, setLiveTracking] = useState([]);
  const [videoInterviews, setVideoInterviews] = useState([]);
  const [notificationCount, setNotificationCount] = useState(0);

  useEffect(() => {
    const fetchAllData = async () => {
      setLoading(true);
      try {
        // Fetch all data in parallel
        const [
          statsData,
          approvalsData,
          revenueData,
          activityData,
          contractsData,
          securityData,
          trackingData,
          interviewsData
        ] = await Promise.all([
          adminService.getDashboardStats(),
          adminService.getPendingApprovals(),
          adminService.getRevenueData(),
          adminService.getRecentActivity(),
          adminService.getContracts(),
          adminService.getSecurityLogs(),
          adminService.getLiveTracking(),
          adminService.getVideoInterviews()
        ]);

        // Set stats with real data
        if (statsData) {
          setStats(statsData);
          // Update notification count from pending approvals
          if (statsData.pendingApprovals) {
            setNotificationCount(statsData.pendingApprovals);
          }
        }

        // Set approvals with real data
        if (approvalsData && approvalsData.length > 0) {
          setPendingApprovals(approvalsData);
        }

        // Set revenue data
        if (revenueData && revenueData.values) {
          setRevenueData(revenueData.values);
          setMonths(revenueData.labels || ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul']);
        }

        // Set activity
        if (activityData && activityData.length > 0) {
          setRecentActivity(activityData);
        }

        // Set contracts
        if (contractsData && contractsData.length > 0) {
          setContracts(contractsData);
        }

        // Set security logs
        if (securityData && securityData.length > 0) {
          setSecurityLogs(securityData);
        }

        // Set live tracking
        if (trackingData && trackingData.length > 0) {
          setLiveTracking(trackingData);
        }

        // Set video interviews
        if (interviewsData && interviewsData.length > 0) {
          setVideoInterviews(interviewsData);
        }

      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
    
    // Poll for updates every 30 seconds
    const interval = setInterval(fetchAllData, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleApprove = async (userId) => {
    try {
      await adminService.approveUser(userId);
      // Refresh approvals after approve
      const updatedApprovals = await adminService.getPendingApprovals();
      setPendingApprovals(updatedApprovals);
      // Update notification count
      setNotificationCount(updatedApprovals.length);
      alert(`User ${userId} approved successfully`);
    } catch (error) {
      alert('Error approving user. Please try again.');
    }
  };

  const handleReject = async (userId) => {
    try {
      await adminService.rejectUser(userId);
      // Refresh approvals after reject
      const updatedApprovals = await adminService.getPendingApprovals();
      setPendingApprovals(updatedApprovals);
      // Update notification count
      setNotificationCount(updatedApprovals.length);
      alert(`User ${userId} rejected`);
    } catch (error) {
      alert('Error rejecting user. Please try again.');
    }
  };

  const handleViewDocuments = (documents) => {
    alert(`Documents: ${documents.join(', ')}`);
  };

  const markNotificationAsRead = (id) => {
    setRecentActivity(recentActivity.map(item => 
      item.id === id ? { ...item, read: true } : item
    ));
    setNotificationCount(prev => Math.max(0, prev - 1));
  };

  // Card click handlers for navigation
  const navigateToUsers = () => navigate('/admin/users');
  const navigateToRevenue = () => navigate('/admin/revenue');
  const navigateToBookings = () => navigate('/admin/bookings');
  const navigateToApprovals = () => navigate('/admin/approvals');
  const navigateToNotifications = () => navigate('/admin/notifications');
  const navigateToProfile = () => navigate('/admin/profile');

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading dashboard data...</p>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      {/* Header with proper notification and profile */}
      <div className="dashboard-header">
        <div className="header-left">
          <button 
            className="menu-toggle" 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle sidebar"
          >
            ☰
          </button>
          <h1 className="dashboard-title">Admin Dashboard</h1>
        </div>
        <div className="header-right">
          {/* Single notification icon with badge */}
          <div className="notification-wrapper" onClick={navigateToNotifications} style={{ position: 'relative', cursor: 'pointer' }}>
            <span className="notification-icon">🔔</span>
            {notificationCount > 0 && (
              <span className="notification-badge">{notificationCount}</span>
            )}
          </div>
          
          {/* Admin profile - removed settings icon */}
          <div className="admin-profile" onClick={navigateToProfile} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img src="https://via.placeholder.com/40" alt="Admin" />
            <span>Admin</span>
          </div>
        </div>
      </div>

      {/* Stats Grid - All Cards Clickable with proper navigation */}
      <div className="stats-grid">
        <div 
          className="stat-card gradient-blue" 
          onClick={navigateToUsers}
          style={{ cursor: 'pointer' }}
        >
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>Total Users</h3>
            <p className="stat-number">{stats.totalUsers?.toLocaleString() || '0'}</p>
            <span className="stat-trend positive">↑ {stats.userGrowth || 0}%</span>
          </div>
        </div>

        <div 
          className="stat-card gradient-green" 
          onClick={navigateToRevenue}
          style={{ cursor: 'pointer' }}
        >
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>Revenue</h3>
            <p className="stat-number">Rs. {stats.revenue?.toLocaleString() || '0'}</p>
            <span className="stat-trend positive">↑ {stats.revenueGrowth || 0}%</span>
          </div>
        </div>

        <div 
          className="stat-card gradient-purple" 
          onClick={navigateToBookings}
          style={{ cursor: 'pointer' }}
        >
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <h3>Active Bookings</h3>
            <p className="stat-number">{stats.activeBookings || 0}</p>
            <span className="stat-trend">→ {stats.bookingChange || 0}%</span>
          </div>
        </div>

        <div 
          className="stat-card gradient-orange" 
          onClick={navigateToApprovals}
          style={{ cursor: 'pointer' }}
        >
          <div className="stat-icon">⏳</div>
          <div className="stat-content">
            <h3>Pending Approvals</h3>
            <p className="stat-number">{pendingApprovals.length}</p>
            <span className="stat-trend negative">↓ {stats.approvalChange || 0}%</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="dashboard-tabs">
        <button 
          className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          📈 Overview
        </button>
        <button 
          className={`tab-btn ${activeTab === 'analytics' ? 'active' : ''}`}
          onClick={() => setActiveTab('analytics')}
        >
          📊 Analytics
        </button>
        <button 
          className={`tab-btn ${activeTab === 'monitoring' ? 'active' : ''}`}
          onClick={() => setActiveTab('monitoring')}
        >
          🎥 Live Monitoring
        </button>
        <button 
          className={`tab-btn ${activeTab === 'contracts' ? 'active' : ''}`}
          onClick={() => setActiveTab('contracts')}
        >
          📄 Contracts ({contracts.length})
        </button>
        <button 
          className={`tab-btn ${activeTab === 'security' ? 'active' : ''}`}
          onClick={() => setActiveTab('security')}
        >
          🔒 Security
        </button>
        <button 
          className={`tab-btn ${activeTab === 'approvals' ? 'active' : ''}`}
          onClick={() => setActiveTab('approvals')}
        >
          ✅ Pending Approvals ({pendingApprovals.length})
        </button>
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {activeTab === 'overview' && (
          <div className="overview-tab">
            <div 
              className="chart-card" 
              onClick={() => navigate('/admin/revenue')}
              style={{ cursor: 'pointer' }}
            >
              <h3>Revenue Overview</h3>
              <div className="chart-container">
                {revenueData.length > 0 ? revenueData.map((value, index) => (
                  <div key={index} className="chart-bar">
                    <div 
                      className="bar-fill" 
                      style={{ height: `${value / 1000}px` }}
                    ></div>
                    <span className="bar-label">{months[index] || `Week ${index + 1}`}</span>
                  </div>
                )) : (
                  <div className="no-data">No revenue data available</div>
                )}
              </div>
            </div>

            <div className="activity-card">
              <h3>Recent Activity</h3>
              <div className="activity-list">
                {recentActivity.length > 0 ? recentActivity.map((activity, index) => (
                  <div 
                    key={index} 
                    className={`activity-item ${!activity.read ? 'unread' : ''}`}
                    onClick={() => {
                      markNotificationAsRead(activity.id);
                      navigate(activity.link || '/admin/audit');
                    }}
                    style={{ cursor: 'pointer' }}
                  >
                    <span className="activity-time">{activity.time}</span>
                    <p>{activity.description}</p>
                  </div>
                )) : (
                  <div className="no-activity">No recent activity</div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="analytics-tab">
            <div className="analytics-grid">
              <div 
                className="analytics-card" 
                onClick={() => navigate('/admin/reports?type=users')}
                style={{ cursor: 'pointer' }}
              >
                <h4>User Growth</h4>
                <div className="pie-chart-placeholder">📊 User Analytics</div>
                <p>↑ 15% this month</p>
              </div>
              <div 
                className="analytics-card" 
                onClick={() => navigate('/admin/reports?type=services')}
                style={{ cursor: 'pointer' }}
              >
                <h4>Service Distribution</h4>
                <div className="pie-chart-placeholder">🥧 Service Stats</div>
                <p>Cook: 35% | Maid: 28% | Driver: 22% | Guard: 15%</p>
              </div>
              <div 
                className="analytics-card full-width" 
                onClick={() => navigate('/admin/reports?type=peak-hours')}
                style={{ cursor: 'pointer' }}
              >
                <h4>Peak Hours Analysis</h4>
                <div className="line-chart-placeholder">📈 Peak Hours</div>
                <p>Peak time: 9 AM - 11 AM</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'monitoring' && (
          <div className="monitoring-tab">
            <div className="monitoring-header">
              <h3>Live Location Tracking</h3>
              <span className="live-badge">🔴 LIVE</span>
            </div>
            <div 
              className="map-placeholder"
              onClick={() => navigate('/admin/live-tracking')}
              style={{ cursor: 'pointer' }}
            >
              🗺️ Live Map View
              <div className="map-overlay">
                {liveTracking.length > 0 ? liveTracking.map((track, index) => (
                  <div key={index} className="tracked-employee">
                    {track.role === 'Driver' ? '🚗' : '🚶'} {track.employee_name} - {track.location}
                  </div>
                )) : (
                  <div className="tracked-employee">No active tracking</div>
                )}
              </div>
            </div>

            <div className="video-interview-section">
              <h3>Video Interviews</h3>
              <div className="interview-grid">
                {videoInterviews.length > 0 ? videoInterviews.map((interview, index) => (
                  <div 
                    key={index} 
                    className="interview-card"
                    onClick={() => navigate('/admin/interviews')}
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="video-placeholder">🎥 {interview.candidate_name}</div>
                    <button className="btn-secondary" onClick={(e) => { e.stopPropagation(); navigate('/admin/interviews'); }}>Review Recording</button>
                  </div>
                )) : (
                  <div className="no-interviews">No video interviews scheduled</div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'contracts' && (
          <div className="contracts-tab">
            <div className="contracts-header">
              <h3>Contract Management</h3>
              <button className="btn-primary" onClick={() => navigate('/admin/contracts/new')}>
                + New Contract
              </button>
            </div>
            <div className="table-card">
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Contract ID</th>
                    <th>Employee</th>
                    <th>Employer</th>
                    <th>Start Date</th>
                    <th>End Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {contracts.length > 0 ? contracts.map((contract) => (
                    <tr key={contract.id}>
                      <td>{contract.id}</td>
                      <td>{contract.employee}</td>
                      <td>{contract.employer}</td>
                      <td>{contract.startDate}</td>
                      <td>{contract.endDate}</td>
                      <td>
                        <span className={`status ${contract.status.toLowerCase()}`}>
                          {contract.status}
                        </span>
                      </td>
                      <td>
                        <button className="btn-icon" onClick={() => navigate(`/admin/contracts/${contract.id}`)}>📝</button>
                        <button className="btn-icon" onClick={() => navigate(`/admin/contracts/${contract.id}/terminate`)}>❌</button>
                        <button className="btn-icon" onClick={() => navigate(`/admin/contracts/${contract.id}/pdf`)}>📄</button>
                      </td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan="7" style={{ textAlign: 'center' }}>No contracts found</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'security' && (
          <div className="security-tab">
            <div className="security-grid">
              <div 
                className="security-card" 
                onClick={() => navigate('/admin/security/logs')}
                style={{ cursor: 'pointer' }}
              >
                <h4>🔐 Login Attempts</h4>
                <p className="security-number">1,284</p>
                <p>Failed: 23 (1.8%)</p>
              </div>
              <div 
                className="security-card" 
                onClick={() => navigate('/admin/security/blocked-ips')}
                style={{ cursor: 'pointer' }}
              >
                <h4>🚫 Blocked IPs</h4>
                <p className="security-number">12</p>
                <button className="btn-link" onClick={(e) => { e.stopPropagation(); navigate('/admin/security/blocked-ips'); }}>View List</button>
              </div>
              <div 
                className="security-card" 
                onClick={() => navigate('/admin/security/audit')}
                style={{ cursor: 'pointer' }}
              >
                <h4>📋 Audit Log</h4>
                <p className="security-number">342</p>
                <p>Events today</p>
              </div>
              <div className="security-card full-width">
                <h4>Recent Security Alerts</h4>
                <div className="alert-list">
                  {securityLogs.length > 0 ? securityLogs.map((log, index) => (
                    <div key={index} className={`alert-item ${log.severity}`}>
                      {log.description}
                    </div>
                  )) : (
                    <div className="no-alerts">No security alerts</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'approvals' && (
          <div className="approvals-tab">
            <div className="approvals-header">
              <h3>User Approval Requests</h3>
              <div className="approval-filters">
                <select className="filter-select">
                  <option>All Roles</option>
                  <option>Employee</option>
                  <option>Employer</option>
                </select>
                <select className="filter-select">
                  <option>All Services</option>
                  <option>Cook</option>
                  <option>Maid</option>
                  <option>Driver</option>
                  <option>Security Guard</option>
                </select>
              </div>
            </div>

            {pendingApprovals.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">✅</div>
                <h3>No Pending Approvals</h3>
                <p>All user requests have been processed</p>
              </div>
            ) : (
              <div className="approvals-grid">
                {pendingApprovals.map((user) => (
                  <div key={user.id} className="approval-card">
                    <div className="approval-card-header">
                      <span className={`role-badge ${user.role.toLowerCase()}`}>
                        {user.role}
                      </span>
                      <span className="approval-id">{user.id}</span>
                    </div>
                    
                    <div className="approval-card-body">
                      <h4>{user.name}</h4>
                      <p className="user-email">{user.email}</p>
                      
                      {user.service && (
                        <div className="user-service">
                          <strong>Service:</strong> {user.service}
                        </div>
                      )}
                      
                      {user.company && (
                        <div className="user-company">
                          <strong>Company:</strong> {user.company}
                        </div>
                      )}
                      
                      <div className="user-documents">
                        <strong>Documents:</strong>
                        <div className="document-tags">
                          {user.documents.map((doc, index) => (
                            <span key={index} className="document-tag">{doc}</span>
                          ))}
                        </div>
                      </div>
                      
                      <div className="applied-date">
                        <strong>Applied:</strong> {user.appliedDate}
                      </div>
                    </div>
                    
                    <div className="approval-card-footer">
                      <button 
                        className="btn-approve"
                        onClick={() => handleApprove(user.id)}
                      >
                        ✅ Approve
                      </button>
                      <button 
                        className="btn-reject"
                        onClick={() => handleReject(user.id)}
                      >
                        ❌ Reject
                      </button>
                      <button 
                        className="btn-view"
                        onClick={() => handleViewDocuments(user.documents)}
                      >
                        📄 View Docs
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="approval-stats">
              <div className="stat-item">
                <span className="stat-label">Pending</span>
                <span className="stat-value">{pendingApprovals.length}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Approved Today</span>
                <span className="stat-value">{stats.approvedToday || 0}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Rejected Today</span>
                <span className="stat-value">{stats.rejectedToday || 0}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Avg. Response</span>
                <span className="stat-value">{stats.avgResponseTime || '0'} hrs</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <button className="fab-button" onClick={() => navigate('/admin/quick-actions')}>
        ➕
      </button>
    </div>
  );
};

export default AdminDashboard;