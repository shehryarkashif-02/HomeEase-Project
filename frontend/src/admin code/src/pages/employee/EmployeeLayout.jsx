import React from 'react';
import { Outlet } from 'react-router-dom';
import EmployeeSidebar from '../../components/employee/EmployeeSidebar';
import '../../styles/dashboard.css';

const EmployeeLayout = () => {
  return (
    <div className="dashboard-layout">
      <EmployeeSidebar />
      <main className="dashboard-content">
        <Outlet />
      </main>
    </div>
  );
};

export default EmployeeLayout;