import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/sidebar.css';

const EmployerSidebar = () => {
  return (
    <div className="sidebar employer-sidebar">
      <h3>Employer Panel</h3>
      <ul>
        <li><Link to="/employer/dashboard">📊 Dashboard</Link></li>
        <li><Link to="/employer/bookings">📅 Bookings</Link></li>
        <li><Link to="/employer/search">🔍 Find Services</Link></li>
        <li><Link to="/employer/attendance">👥 Attendance</Link></li>
        <li><Link to="/employer/payments">💰 Payments</Link></li>
        <li><Link to="/employer/profile">👤 Profile</Link></li>
      </ul>
    </div>
  );
};

export default EmployerSidebar;