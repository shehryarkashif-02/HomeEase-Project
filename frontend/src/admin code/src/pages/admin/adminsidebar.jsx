import React from 'react';
import { NavLink } from 'react-router-dom';
import '../../styles/sidebar.css';

const AdminSidebar = () => {
  return (
    <div className="sidebar admin-sidebar">
      <h3>Admin Panel</h3>
      <ul>
        <li>
          <NavLink 
            to="/admin/dashboard" 
            className={({ isActive }) => isActive ? 'active-link' : ''}
          >
            📊 Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/admin/users" 
            className={({ isActive }) => isActive ? 'active-link' : ''}
          >
            👥 Users
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/admin/revenue" 
            className={({ isActive }) => isActive ? 'active-link' : ''}
          >
            💰 Revenue
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/admin/bookings" 
            className={({ isActive }) => isActive ? 'active-link' : ''}
          >
            📊 Active Bookings
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/admin/approvals" 
            className={({ isActive }) => isActive ? 'active-link' : ''}
          >
            ✅ Pending Approvals
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/admin/settings" 
            className={({ isActive }) => isActive ? 'active-link' : ''}
          >
            ⚙️ Settings
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/admin/security" 
            className={({ isActive }) => isActive ? 'active-link' : ''}
          >
            🔒 Security
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/admin/monitoring" 
            className={({ isActive }) => isActive ? 'active-link' : ''}
          >
            📈 Monitoring
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/admin/reports" 
            className={({ isActive }) => isActive ? 'active-link' : ''}
          >
            📑 Reports
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/admin/audit" 
            className={({ isActive }) => isActive ? 'active-link' : ''}
          >
            🔍 Audit
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/admin/contracts" 
            className={({ isActive }) => isActive ? 'active-link' : ''}
          >
            📄 Contracts
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/admin/compliance" 
            className={({ isActive }) => isActive ? 'active-link' : ''}
          >
            ✅ Compliance
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default AdminSidebar;