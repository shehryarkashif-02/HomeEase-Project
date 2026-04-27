import React from 'react';
import '../../styles/dashboard.css';

const EmployeeDashboard = () => {
  return (
    <div>
      <h1 className="dashboard-title">Employee Dashboard</h1>
      <p className="dashboard-subtitle">Welcome back, John! Here's your overview.</p>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Today's Attendance</h3>
          <p>Present</p>
        </div>
        <div className="dashboard-card">
          <h3>Total Jobs</h3>
          <p>5</p>
        </div>
        <div className="dashboard-card">
          <h3>Completed Jobs</h3>
          <p>3</p>
        </div>
        <div className="dashboard-card">
          <h3>Pending Payments</h3>
          <p>Rs. 15,000</p>
        </div>
      </div>

      <div className="table-card">
        <h3 style={{ marginBottom: '20px' }}>Recent Jobs</h3>
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Job ID</th>
              <th>Service</th>
              <th>Employer</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>#1001</td>
              <td>Cook</td>
              <td>Ahmed Family</td>
              <td>2026-02-14</td>
              <td><span className="status active">Active</span></td>
            </tr>
            <tr>
              <td>#1002</td>
              <td>Driver</td>
              <td>Khan Family</td>
              <td>2026-02-13</td>
              <td><span className="status completed">Completed</span></td>
            </tr>
            <tr>
              <td>#1003</td>
              <td>Maid</td>
              <td>Ali Family</td>
              <td>2026-02-12</td>
              <td><span className="status pending">Pending</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EmployeeDashboard;