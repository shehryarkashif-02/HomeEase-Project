import React from "react";
import { Link } from "react-router-dom";


export default function EmployeeDashboard() {
  return (
    <div className="dashboard-container">

      {/* TOP SECTION */}
      <h2 className="dashboard-title">Service Provider Dashboard</h2>
      <p className="dashboard-sub">Welcome to your work panel</p>

      {/* GRID CARDS */}
      <div className="dashboard-grid">

        {/* Today Job */}
        <div className="dash-card">
          <h3>Today's Job</h3>
          <p className="dash-value">No job assigned</p>
          <Link to="/employee/myjobs" className="dash-btn">View Jobs</Link>
        </div>

        {/* Attendance */}
        <div className="dash-card">
          <h3>Attendance</h3>
          <p className="dash-value">Not Marked Today</p>
          <Link to="/employee/mark-attendance" className="dash-btn green">
            Mark Attendance
          </Link>
        </div>

        {/* Jobs Completed */}
        <div className="dash-card">
          <h3>Jobs Completed</h3>
          <p className="dash-number">12</p>
        </div>

        {/* Salary Summary */}
        <div className="dash-card">
          <h3>Total Salary</h3>
          <p className="dash-number">Rs. 42,000</p>
          <Link to="/employee/payment-history" className="dash-btn">View Payments</Link>
        </div>

        {/* Documents */}
        <div className="dash-card full">
          <h3>Documents Status</h3>
          <p className="dash-value yellow">Pending Verification</p>

          <div className="docs-btns">
            <Link to="/employee/upload-docs" className="dash-btn blue">Upload Docs</Link>
            <Link to="/employee/documents" className="dash-btn">View Documents</Link>
          </div>
        </div>

      </div>

      {/* QUICK ACTIONS */}
      <h3 className="section-title">Quick Actions</h3>
      <div className="quick-actions">
        <Link to="/employee/jobs" className="quick-btn">My Jobs</Link>
        <Link to="/employee/mark-attendance" className="quick-btn">Mark Attendance</Link>
        <Link to="/employee/upload-docs" className="quick-btn">Upload Docs</Link>
      </div>

    </div>
  );
}
