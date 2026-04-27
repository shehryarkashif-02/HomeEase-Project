import React from 'react';
import { Outlet } from 'react-router-dom';
import AdminSidebar from './adminsidebar';
import AdminHeader from './adminheader';
import '../../styles/admin-layout.css';

const AdminLayout = () => {
  return (
    <div className="admin-layout">
      <AdminHeader />
      <div className="admin-container">
        <AdminSidebar />
        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;