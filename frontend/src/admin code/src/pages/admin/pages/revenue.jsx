import React, { useState } from 'react';
import '../../../styles/dashboard.css';
import '../../../styles/admin-components.css';

const AdminRevenue = () => {
  const [period, setPeriod] = useState('month');

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Revenue Analytics</h1>
        <p className="dashboard-subtitle">Track earnings and financial performance</p>
      </div>

      {/* Period Selector */}
      <div className="filter-bar" style={{ marginBottom: '30px' }}>
        <select 
          className="filter-select"
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
        >
          <option value="week">This Week</option>
          <option value="month">This Month</option>
          <option value="quarter">This Quarter</option>
          <option value="year">This Year</option>
        </select>
        <button className="btn-primary">Apply Filter</button>
        <button className="filter-btn">Export Report</button>
      </div>

      {/* Revenue Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card gradient-green">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>Total Revenue</h3>
            <p className="stat-number">Rs. 450,000</p>
            <span className="stat-trend positive">↑ 12%</span>
          </div>
        </div>
        <div className="stat-card gradient-blue">
          <div className="stat-icon">💳</div>
          <div className="stat-content">
            <h3>Pending Payments</h3>
            <p className="stat-number">Rs. 45,000</p>
            <span className="stat-trend negative">↓ 3%</span>
          </div>
        </div>
        <div className="stat-card gradient-purple">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <h3>Avg. Transaction</h3>
            <p className="stat-number">Rs. 1,250</p>
            <span className="stat-trend positive">↑ 5%</span>
          </div>
        </div>
        <div className="stat-card gradient-orange">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>Paying Users</h3>
            <p className="stat-number">342</p>
            <span className="stat-trend positive">↑ 8%</span>
          </div>
        </div>
      </div>

      {/* Revenue Chart */}
      <div className="table-card" style={{ marginTop: '30px' }}>
        <h3 style={{ marginBottom: '20px' }}>Revenue Trend ({period})</h3>
        <div style={{ height: '300px', background: '#f5f5f5', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          📈 Revenue Chart - Last {period}
        </div>
      </div>

      {/* Revenue by Service */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '30px' }}>
        <div className="table-card">
          <h3 style={{ marginBottom: '20px' }}>Revenue by Service</h3>
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Service</th>
                <th>Revenue</th>
                <th>%</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Cook</td>
                <td>Rs. 180,000</td>
                <td>40%</td>
              </tr>
              <tr>
                <td>Maid</td>
                <td>Rs. 135,000</td>
                <td>30%</td>
              </tr>
              <tr>
                <td>Driver</td>
                <td>Rs. 90,000</td>
                <td>20%</td>
              </tr>
              <tr>
                <td>Security Guard</td>
                <td>Rs. 45,000</td>
                <td>10%</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="table-card">
          <h3 style={{ marginBottom: '20px' }}>Recent Transactions</h3>
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>User</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>#T001</td>
                <td>John Doe</td>
                <td>Rs. 5,000</td>
                <td><span className="status active">Paid</span></td>
              </tr>
              <tr>
                <td>#T002</td>
                <td>Jane Smith</td>
                <td>Rs. 3,500</td>
                <td><span className="status active">Paid</span></td>
              </tr>
              <tr>
                <td>#T003</td>
                <td>Ali Khan</td>
                <td>Rs. 4,200</td>
                <td><span className="status pending">Pending</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminRevenue;