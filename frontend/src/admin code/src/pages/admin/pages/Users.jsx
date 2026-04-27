import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import "../../../styles/dashboard.css";
import "../../../styles/admin-components.css";
import adminService from '../../../services/adminService';  // Fixed path

const AdminUsers = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    pending: 0,
    blocked: 0
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      // You'll need to add this method to adminService
      const response = await fetch('/api/admin/users');
      const data = await response.json();
      setUsers(data);
      
      // Calculate stats
      const active = data.filter(u => u.status === 'active').length;
      const pending = data.filter(u => u.status === 'pending').length;
      const blocked = data.filter(u => u.status === 'blocked').length;
      
      setStats({
        total: data.length,
        active,
        pending,
        blocked
      });
    } catch (error) {
      console.error('Error fetching users:', error);
      // Fallback data
      setUsers([
        { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Employee', status: 'active', joined: '2026-01-15' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Employer', status: 'active', joined: '2026-01-20' },
        { id: 3, name: 'Ali Khan', email: 'ali@example.com', role: 'Employee', status: 'pending', joined: '2026-02-01' },
        { id: 4, name: 'Sara Ahmed', email: 'sara@example.com', role: 'Employee', status: 'active', joined: '2026-01-10' },
        { id: 5, name: 'Usman Traders', email: 'usman@example.com', role: 'Employer', status: 'active', joined: '2026-01-05' },
      ]);
      
      setStats({
        total: 5,
        active: 4,
        pending: 1,
        blocked: 0
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading users...</p>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">User Management</h1>
        <p className="dashboard-subtitle">Manage all users in the system</p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card gradient-blue" onClick={() => navigate('/admin/users')} style={{ cursor: 'pointer' }}>
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>Total Users</h3>
            <p className="stat-number">{stats.total}</p>
          </div>
        </div>
        <div className="stat-card gradient-green" onClick={() => navigate('/admin/users?status=active')} style={{ cursor: 'pointer' }}>
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>Active</h3>
            <p className="stat-number">{stats.active}</p>
          </div>
        </div>
        <div className="stat-card gradient-orange" onClick={() => navigate('/admin/users?status=pending')} style={{ cursor: 'pointer' }}>
          <div className="stat-icon">⏳</div>
          <div className="stat-content">
            <h3>Pending</h3>
            <p className="stat-number">{stats.pending}</p>
          </div>
        </div>
        <div className="stat-card gradient-purple" onClick={() => navigate('/admin/users?status=blocked')} style={{ cursor: 'pointer' }}>
          <div className="stat-icon">🚫</div>
          <div className="stat-content">
            <h3>Blocked</h3>
            <p className="stat-number">{stats.blocked}</p>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="filter-bar">
        <input type="text" placeholder="Search users..." className="filter-input" />
        <select className="filter-select">
          <option>All Roles</option>
          <option>Employee</option>
          <option>Employer</option>
          <option>Admin</option>
        </select>
        <select className="filter-select">
          <option>All Status</option>
          <option>Active</option>
          <option>Pending</option>
          <option>Blocked</option>
        </select>
        <button className="filter-btn">Filter</button>
        <button className="btn-primary" onClick={() => navigate('/admin/users/add')}>+ Add User</button>
      </div>

      {/* Users Table */}
      <div className="table-card">
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Joined</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td>#{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>{user.joined}</td>
                <td>
                  <span className={`status ${user.status}`}>
                    {user.status}
                  </span>
                </td>
                <td>
                  <button className="btn-icon" onClick={() => navigate(`/admin/users/${user.id}`)} title="View">👁️</button>
                  <button className="btn-icon" onClick={() => navigate(`/admin/users/${user.id}/edit`)} title="Edit">✏️</button>
                  <button className="btn-icon" onClick={() => {
                    if(window.confirm('Are you sure?')) {
                      // Handle delete
                    }
                  }} title="Delete">🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminUsers;