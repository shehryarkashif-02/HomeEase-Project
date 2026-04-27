// src/pages/admin/SalaryReports.jsx
import React, { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import Table from '../../components/UI/Table';

const SalaryReports = () => {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    // Simulated mock data fetching for salary reports
    setReports([
      { id: 1, employee: 'Alice', amount: 3000, month: 'December' },
      { id: 2, employee: 'Bob', amount: 2500, month: 'December' },
    ]);
  }, []);

  const headers = ['ID', 'Employee', 'Amount', 'Month'];

  return (
    <Layout>
      <h1>Salary Reports</h1>
      <Table headers={headers} data={reports} />
    </Layout>
  );
};

export default SalaryReports;
