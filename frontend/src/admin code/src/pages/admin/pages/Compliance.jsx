import React, { useState } from 'react';
import '../../../styles/dashboard.css';
import '../../../styles/admin-components.css';

const AdminCompliance = () => {
  const [activeTab, setActiveTab] = useState('policies');

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Compliance Dashboard</h1>
        <p className="dashboard-subtitle">Manage policies, agreements, and legal compliance</p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card gradient-blue">
          <div className="stat-icon">📋</div>
          <div className="stat-content">
            <h3>Active Policies</h3>
            <p className="stat-number">12</p>
          </div>
        </div>
        <div className="stat-card gradient-green">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>Compliant Users</h3>
            <p className="stat-number">1,156</p>
          </div>
        </div>
        <div className="stat-card gradient-orange">
          <div className="stat-icon">⚠️</div>
          <div className="stat-content">
            <h3>Pending Reviews</h3>
            <p className="stat-number">8</p>
          </div>
        </div>
        <div className="stat-card gradient-purple">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <h3>Audit Score</h3>
            <p className="stat-number">94%</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="dashboard-tabs" style={{ marginTop: '30px' }}>
        <button 
          className={`tab-btn ${activeTab === 'policies' ? 'active' : ''}`}
          onClick={() => setActiveTab('policies')}
        >
          📋 Policies
        </button>
        <button 
          className={`tab-btn ${activeTab === 'agreements' ? 'active' : ''}`}
          onClick={() => setActiveTab('agreements')}
        >
          📄 User Agreements
        </button>
        <button 
          className={`tab-btn ${activeTab === 'audits' ? 'active' : ''}`}
          onClick={() => setActiveTab('audits')}
        >
          🔍 Compliance Audits
        </button>
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {activeTab === 'policies' && (
          <div>
            <div className="filter-bar" style={{ marginTop: '20px' }}>
              <input type="text" placeholder="Search policies..." className="filter-input" />
              <button className="btn-primary">+ New Policy</button>
            </div>

            <div className="table-card" style={{ marginTop: '30px' }}>
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Policy Name</th>
                    <th>Category</th>
                    <th>Version</th>
                    <th>Effective Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Terms of Service</td>
                    <td>Legal</td>
                    <td>v2.1</td>
                    <td>2026-01-01</td>
                    <td><span className="status active">Active</span></td>
                    <td>
                      <button className="btn-icon">👁️</button>
                      <button className="btn-icon">✏️</button>
                    </td>
                  </tr>
                  <tr>
                    <td>Privacy Policy</td>
                    <td>Legal</td>
                    <td>v3.0</td>
                    <td>2026-01-01</td>
                    <td><span className="status active">Active</span></td>
                    <td>
                      <button className="btn-icon">👁️</button>
                      <button className="btn-icon">✏️</button>
                    </td>
                  </tr>
                  <tr>
                    <td>Code of Conduct</td>
                    <td>HR</td>
                    <td>v1.5</td>
                    <td>2026-02-01</td>
                    <td><span className="status pending">Pending</span></td>
                    <td>
                      <button className="btn-icon">👁️</button>
                      <button className="btn-icon">✏️</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'agreements' && (
          <div>
            <div className="filter-bar" style={{ marginTop: '20px' }}>
              <input type="text" placeholder="Search agreements..." className="filter-input" />
              <select className="filter-select">
                <option>All Status</option>
                <option>Accepted</option>
                <option>Pending</option>
              </select>
            </div>

            <div className="table-card" style={{ marginTop: '30px' }}>
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Role</th>
                    <th>Agreement</th>
                    <th>Accepted Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>John Doe</td>
                    <td>Employee</td>
                    <td>Terms of Service v2.1</td>
                    <td>2026-01-15</td>
                    <td><span className="status active">Accepted</span></td>
                    <td><button className="btn-icon">📄</button></td>
                  </tr>
                  <tr>
                    <td>Jane Smith</td>
                    <td>Employer</td>
                    <td>Terms of Service v2.1</td>
                    <td>2026-01-20</td>
                    <td><span className="status active">Accepted</span></td>
                    <td><button className="btn-icon">📄</button></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'audits' && (
          <div>
            <div className="filter-bar" style={{ marginTop: '20px' }}>
              <button className="btn-primary">Run New Audit</button>
              <button className="filter-btn">Export Report</button>
            </div>

            <div className="table-card" style={{ marginTop: '30px' }}>
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Audit ID</th>
                    <th>Date</th>
                    <th>Scope</th>
                    <th>Findings</th>
                    <th>Score</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>#AUD-001</td>
                    <td>2026-02-10</td>
                    <td>Full System</td>
                    <td>3 minor issues</td>
                    <td>94%</td>
                    <td><span className="status active">Completed</span></td>
                    <td><button className="btn-icon">📄</button></td>
                  </tr>
                  <tr>
                    <td>#AUD-002</td>
                    <td>2026-02-05</td>
                    <td>User Data</td>
                    <td>No issues</td>
                    <td>100%</td>
                    <td><span className="status active">Completed</span></td>
                    <td><button className="btn-icon">📄</button></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminCompliance;