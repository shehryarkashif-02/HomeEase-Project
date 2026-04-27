import React from 'react';
import '../../styles/dashboard.css';

const MyJobs = () => {
  return (
    <div>
      <h1 className="dashboard-title">My Jobs</h1>
      <p className="dashboard-subtitle">View and manage your assigned jobs</p>

      <div className="filter-bar">
        <input type="text" placeholder="Search jobs..." className="filter-input" />
        <select className="filter-select">
          <option>All Status</option>
          <option>Active</option>
          <option>Completed</option>
          <option>Pending</option>
        </select>
        <button className="filter-btn">Filter</button>
      </div>

      <div className="table-card">
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Job ID</th>
              <th>Service</th>
              <th>Employer</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>#1001</td>
              <td>Cook</td>
              <td>Ahmed Family</td>
              <td>2026-02-14</td>
              <td>09:00 AM</td>
              <td><span className="status active">Active</span></td>
              <td><button className="btn-primary small">View</button></td>
            </tr>
            <tr>
              <td>#1002</td>
              <td>Driver</td>
              <td>Khan Family</td>
              <td>2026-02-13</td>
              <td>02:00 PM</td>
              <td><span className="status completed">Completed</span></td>
              <td><button className="btn-primary small">View</button></td>
            </tr>
            <tr>
              <td>#1003</td>
              <td>Maid</td>
              <td>Ali Family</td>
              <td>2026-02-12</td>
              <td>10:00 AM</td>
              <td><span className="status pending">Pending</span></td>
              <td><button className="btn-primary small">View</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyJobs;