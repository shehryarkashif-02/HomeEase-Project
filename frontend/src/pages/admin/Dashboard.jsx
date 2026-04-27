// Admin/Dashboard.jsx
import React from 'react';
import Navbar from '../../components/UI/Navbar';
import Sidebar from '../../components/UI/Sidebar';
import Card from '../../components/UI/Card';

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        <h1>Admin Dashboard</h1>
        <div className="dashboard-cards">
          <Card title="Total Bookings" value="123" />
          <Card title="Total Users" value="456" />
          <Card title="Pending Payments" value="$7890" />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
