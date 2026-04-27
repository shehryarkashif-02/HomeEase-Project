import React from 'react';
import { Outlet } from 'react-router-dom';
import EmployerSidebar from '../../components/employer/EmployerSidebar';
import '../../styles/dashboard.css';

const EmployerLayout = () => {
  return (
    <div className="dashboard-layout">
      <EmployerSidebar />
      <main className="dashboard-content">
        <Outlet />
      </main>
    </div>
  );
};

export default EmployerLayout;