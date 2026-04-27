import React from 'react';
import { Link } from 'react-router-dom';

export default function EmployerDashboard() {
  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">Employer Dashboard</h2>
      <p className="dashboard-sub">Manage your work efficiently</p>

      {/* Dashboard Grid Cards */}
      <div className="dashboard-grid">
        {/* Pending Bookings */}
        <div className="dash-card">
          <h3>Pending Bookings</h3>
          <p className="dash-value">5 Pending</p>
          <Link to="/employer/mybookings" className="dash-btn">View Bookings</Link>
        </div>

        {/* Attendance Overview */}
        <div className="dash-card">
          <h3>Attendance Overview</h3>
          <p className="dash-value">Employee Attendance Summary</p>
          <Link to="/employer/attendance-view" className="dash-btn green">View Attendance</Link>
        </div>

        {/* Pay Employees */}
        <div className="dash-card">
          <h3>Pay Employees</h3>
          <p className="dash-value">Pending Payments: Rs. 20,000</p>
          <Link to="/employer/payemployee" className="dash-btn">Pay Employees</Link>
        </div>

        {/* My Bookings */}
        <div className="dash-card">
          <h3>My Bookings</h3>
          <p className="dash-value">4 Active Bookings</p>
          <Link to="/employer/mybookings" className="dash-btn">Manage Bookings</Link>
        </div>
      </div>

      {/* Quick Actions */}
      <h3 className="section-title">Quick Actions</h3>
      <div className="quick-actions">
        <Link to="/employer/hire-employee" className="quick-btn">Hire Employee</Link>
        <Link to="/employer/payemployee" className="quick-btn">Make Payment</Link>
        <Link to="/employer/mybookings" className="quick-btn">View Bookings</Link>
      </div>
    </div>
  );
}
