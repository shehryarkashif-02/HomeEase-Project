import React, { useState } from 'react';
import '../../../styles/dashboard.css';
import '../../../styles/admin-components.css';

const AdminReports = () => {
  const [reportType, setReportType] = useState('revenue');
  const [dateRange, setDateRange] = useState('month');

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Reports & Analytics</h1>
        <p className="dashboard-subtitle">Generate and view system reports</p>
      </div>

      {/* Report Controls */}
      <div className="filter-bar" style={{ marginBottom: '30px' }}>
        <select 
          className="filter-select"
          value={reportType}
          onChange={(e) => setReportType(e.target.value)}
        >
          <option value="revenue">Revenue Report</option>
          <option value="users">User Growth</option>
          <option value="bookings">Booking Statistics</option>
          <option value="services">Service Performance</option>
        </select>

        <select 
          className="filter-select"
          value={dateRange}
          onChange={(e) => setDateRange(e.target.value)}
        >
          <option value="week">Last 7 Days</option>
          <option value="month">Last 30 Days</option>
          <option value="quarter">Last 3 Months</option>
          <option value="year">Last 12 Months</option>
        </select>

        <button className="btn-primary">Generate Report</button>
        <button className="filter-btn">Export CSV</button>
        <button className="filter-btn">Export PDF</button>
      </div>

      {/* Summary Cards */}
      <div className="stats-grid">
        <div className="stat-card gradient-blue">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>Total Revenue</h3>
            <p className="stat-number">Rs. 450,000</p>
            <span className="stat-trend positive">↑ 12%</span>
          </div>
        </div>
        <div className="stat-card gradient-green">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>New Users</h3>
            <p className="stat-number">156</p>
            <span className="stat-trend positive">↑ 8%</span>
          </div>
        </div>
        <div className="stat-card gradient-purple">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <h3>Total Bookings</h3>
            <p className="stat-number">342</p>
            <span className="stat-trend">→ 0%</span>
          </div>
        </div>
        <div className="stat-card gradient-orange">
          <div className="stat-icon">⭐</div>
          <div className="stat-content">
            <h3>Avg. Rating</h3>
            <p className="stat-number">4.5</p>
            <span className="stat-trend positive">↑ 0.3</span>
          </div>
        </div>
      </div>

      {/* Main Chart */}
      <div className="table-card" style={{ marginTop: '30px' }}>
        <h3 style={{ marginBottom: '20px' }}>Revenue Overview ({dateRange})</h3>
        <div style={{ height: '300px', background: '#f5f5f5', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          📈 Revenue Chart - {reportType} report for last {dateRange}
        </div>
      </div>

      {/* Data Table */}
      <div className="table-card" style={{ marginTop: '30px' }}>
        <h3 style={{ marginBottom: '20px' }}>Detailed Breakdown</h3>
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Revenue</th>
              <th>Bookings</th>
              <th>New Users</th>
              <th>Growth</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>2026-02-15</td>
              <td>Rs. 45,000</td>
              <td>28</td>
              <td>12</td>
              <td><span className="status active">↑ 5%</span></td>
            </tr>
            <tr>
              <td>2026-02-14</td>
              <td>Rs. 42,500</td>
              <td>25</td>
              <td>10</td>
              <td><span className="status active">↑ 3%</span></td>
            </tr>
            <tr>
              <td>2026-02-13</td>
              <td>Rs. 41,200</td>
              <td>24</td>
              <td>9</td>
              <td><span className="status active">↑ 2%</span></td>
            </tr>
            <tr>
              <td>2026-02-12</td>
              <td>Rs. 40,000</td>
              <td>22</td>
              <td>8</td>
              <td><span className="status">→ 0%</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminReports;