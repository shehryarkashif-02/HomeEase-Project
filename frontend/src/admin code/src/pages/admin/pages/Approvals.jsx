import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../../styles/dashboard.css';
import '../../../styles/admin-components.css';
import adminService from '../../../services/adminService';

const AdminApprovals = () => {
  const navigate = useNavigate();
  const [approvals, setApprovals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    pending: 0,
    approvedToday: 0,
    employees: 0,
    employers: 0
  });

  useEffect(() => {
    fetchApprovals();
  }, []);

  const fetchApprovals = async () => {
    try {
      setLoading(true);
      const data = await adminService.getPendingApprovals();
      setApprovals(data);
      
      // Calculate stats
      const employees = data.filter(a => a.role === 'Employee').length;
      const employers = data.filter(a => a.role === 'Employer').length;
      
      setStats({
        pending: data.length,
        approvedToday: 5, // You can fetch this from API
        employees,
        employers
      });
    } catch (error) {
      console.error('Error fetching approvals:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      await adminService.approveUser(id);
      await fetchApprovals(); // Refresh the list
      alert(`User ${id} approved successfully`);
    } catch (error) {
      alert('Error approving user. Please try again.');
    }
  };

  const handleReject = async (id) => {
    try {
      await adminService.rejectUser(id);
      await fetchApprovals(); // Refresh the list
      alert(`User ${id} rejected`);
    } catch (error) {
      alert('Error rejecting user. Please try again.');
    }
  };

  const handleViewDocuments = (docs) => {
    alert(`Documents: ${docs.join(', ')}`);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading approvals...</p>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Pending Approvals</h1>
        <p className="dashboard-subtitle">Review and manage user registration requests</p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card gradient-orange" onClick={() => navigate('/admin/approvals')} style={{ cursor: 'pointer' }}>
          <div className="stat-icon">⏳</div>
          <div className="stat-content">
            <h3>Pending</h3>
            <p className="stat-number">{stats.pending}</p>
          </div>
        </div>
        <div className="stat-card gradient-green" onClick={() => navigate('/admin/approvals?status=approved')} style={{ cursor: 'pointer' }}>
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>Approved Today</h3>
            <p className="stat-number">{stats.approvedToday}</p>
          </div>
        </div>
        <div className="stat-card gradient-blue" onClick={() => navigate('/admin/users?role=employee')} style={{ cursor: 'pointer' }}>
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>Employees</h3>
            <p className="stat-number">{stats.employees}</p>
          </div>
        </div>
        <div className="stat-card gradient-purple" onClick={() => navigate('/admin/users?role=employer')} style={{ cursor: 'pointer' }}>
          <div className="stat-icon">🏢</div>
          <div className="stat-content">
            <h3>Employers</h3>
            <p className="stat-number">{stats.employers}</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="filter-bar" style={{ marginTop: '20px' }}>
        <input type="text" placeholder="Search requests..." className="filter-input" />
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

      {/* Approvals Grid */}
      <div className="approvals-grid" style={{ marginTop: '30px' }}>
        {approvals.length > 0 ? approvals.map((user) => (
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
        )) : (
          <div className="empty-state" style={{ gridColumn: '1/-1' }}>
            <div className="empty-icon">✅</div>
            <h3>No Pending Approvals</h3>
            <p>All user requests have been processed</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminApprovals;