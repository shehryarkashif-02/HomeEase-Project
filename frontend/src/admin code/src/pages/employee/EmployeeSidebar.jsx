import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/sidebar.css';

const EmployeeSidebar = () => {
  return (
    <div className="sidebar">
      <h3>Employee Panel</h3>
      <ul>
        <li><Link to="/employee/dashboard">📊 Dashboard</Link></li>
        <li><Link to="/employee/mark-attendance">📝 Mark Attendance</Link></li>
        <li><Link to="/employee/attendance-history">📋 Attendance History</Link></li>
        <li><Link to="/employee/documents">📁 Documents</Link></li>
        <li><Link to="/employee/upload-docs">☁️ Upload Docs</Link></li>
        <li><Link to="/employee/my-jobs">💼 My Jobs</Link></li>
        <li><Link to="/employee/services">🛠️ Services</Link></li>
        <li><Link to="/employee/payments">💰 Payments</Link></li>
        <li><Link to="/employee/profile">👤 Profile</Link></li>
      </ul>
    </div>
  );
};

export default EmployeeSidebar;