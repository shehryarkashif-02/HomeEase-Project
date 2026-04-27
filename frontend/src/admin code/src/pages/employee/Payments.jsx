import React from 'react';
import '../../styles/dashboard.css';

const Payments = () => {
  return (
    <div>
      <h1 className="dashboard-title">Payment History</h1>
      <p className="dashboard-subtitle">Your earnings and transaction history</p>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Total Earnings</h3>
          <p>Rs. 45,000</p>
        </div>
        <div className="dashboard-card">
          <h3>This Month</h3>
          <p>Rs. 15,000</p>
        </div>
        <div className="dashboard-card">
          <h3>Pending</h3>
          <p>Rs. 5,000</p>
        </div>
        <div className="dashboard-card">
          <h3>Next Payment</h3>
          <p>Feb 28, 2026</p>
        </div>
      </div>

      <div className="table-card">
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Job ID</th>
              <th>Employer</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>2026-02-10</td>
              <td>#1001</td>
              <td>Ahmed Family</td>
              <td>Rs. 5,000</td>
              <td><span className="status completed">Paid</span></td>
            </tr>
            <tr>
              <td>2026-02-08</td>
              <td>#1002</td>
              <td>Khan Family</td>
              <td>Rs. 4,500</td>
              <td><span className="status completed">Paid</span></td>
            </tr>
            <tr>
              <td>2026-02-05</td>
              <td>#1003</td>
              <td>Ali Family</td>
              <td>Rs. 5,500</td>
              <td><span className="status pending">Pending</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Payments;