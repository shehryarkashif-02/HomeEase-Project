import React from 'react';
import { NavLink } from 'react-router-dom';
import '../../styles/sidebar.css';

const AdminSidebar = () => {
  return (
    <div className="sidebar admin-sidebar">
      <h3>Admin Panel</h3>
      <ul>
        <li>
          <NavLink to="/admin/dashboard" className={({ isActive }) => isActive ? 'active' : ''}>
            📊 Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink to="/admin/users" className={({ isActive }) => isActive ? 'active' : ''}>
            👥 Users
          </NavLink>
        </li>
        <li>
          <NavLink to="/admin/settings" className={({ isActive }) => isActive ? 'active' : ''}>
            ⚙️ Settings
          </NavLink>
        </li>
        <li>
          <NavLink to="/admin/security" className={({ isActive }) => isActive ? 'active' : ''}>
            🔒 Security
          </NavLink>
        </li>
        <li>
          <NavLink to="/admin/monitoring" className={({ isActive }) => isActive ? 'active' : ''}>
            📈 Monitoring
          </NavLink>
        </li>
        <li>
          <NavLink to="/admin/reports" className={({ isActive }) => isActive ? 'active' : ''}>
            📑 Reports
          </NavLink>
        </li>
        <li>
          <NavLink to="/admin/audit" className={({ isActive }) => isActive ? 'active' : ''}>
            🔍 Audit
          </NavLink>
        </li>
        <li>
          <NavLink to="/admin/contracts" className={({ isActive }) => isActive ? 'active' : ''}>
            📄 Contracts
          </NavLink>
        </li>
        <li>
          <NavLink to="/admin/compliance" className={({ isActive }) => isActive ? 'active' : ''}>
            ✅ Compliance
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default AdminSidebar;