// src/pages/admin/Payments.jsx
import React, { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import Table from '../../components/UI/Table';

const Payments = () => {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    // Simulated mock data fetching for payments
    setPayments([
      { id: 1, user: 'Alice', amount: 200, status: 'Paid' },
      { id: 2, user: 'Bob', amount: 150, status: 'Pending' },
    ]);
  }, []);

  const headers = ['ID', 'User', 'Amount', 'Status'];

  return (
    <Layout>
      <h1>Payments</h1>
      <Table headers={headers} data={payments} />
    </Layout>
  );
};

export default Payments;
