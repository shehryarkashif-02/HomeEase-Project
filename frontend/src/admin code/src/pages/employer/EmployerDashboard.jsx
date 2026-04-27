import React from 'react';
import '../../styles/dashboard.css';

const EmployerDashboard = () => {
  return (
    <div>
      <h1 className="dashboard-title">Employer Dashboard</h1>
      <p className="dashboard-subtitle">Welcome back! Manage your bookings and employees.</p>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Active Bookings</h3>
          <p>3</p>
        </div>
        <div className="dashboard-card">
          <h3>Total Employees</h3>
          <p>8</p>
        </div>
        <div className="dashboard-card">
          <h3>Completed Jobs</h3>
          <p>15</p>
        </div>
        <div className="dashboard-card">
          <h3>Due Payments</h3>
          <p>Rs. 25,000</p>
        </div>
      </div>

      <div className="table-card">
        <h3 style={{ marginBottom: '20px' }}>Recent Bookings</h3>
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Booking ID</th>
              <th>Employee</th>
              <th>Service</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>#B001</td>
              <td>John Doe</td>
              <td>Cook</td>
              <td>2026-02-14</td>
              <td><span className="status active">Active</span></td>
            </tr>
            <tr>
              <td>#B002</td>
              <td>Jane Smith</td>
              <td>Maid</td>
              <td>2026-02-13</td>
              <td><span className="status completed">Completed</span></td>
            </tr>
            <tr>
              <td>#B003</td>
              <td>Ali Khan</td>
              <td>Driver</td>
              <td>2026-02-12</td>
              <td><span className="status pending">Pending</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EmployerDashboard;