import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/admin-layout.css';

const AdminHeader = ({ notificationCount = 0, toggleSidebar }) => {
  const navigate = useNavigate();

  return (
    <header className="admin-header">
      <div className="header-left">
        <button className="menu-toggle" onClick={toggleSidebar}>
          ☰
        </button>
        <h2>Admin Panel</h2>
      </div>
      <div className="header-right">
        <div className="notification-wrapper" onClick={() => navigate('/admin/notifications')}>
          <span className="notification-icon">🔔</span>
          {notificationCount > 0 && (
            <span className="notification-badge">{notificationCount}</span>
          )}
        </div>
        <div className="admin-profile" onClick={() => navigate('/admin/profile')}>
          <img src="https://via.placeholder.com/35" alt="Admin" />
          <span>Admin</span>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;