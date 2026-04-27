// src/pages/admin/AllBookings.jsx
import React, { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import Table from '../../components/UI/Table';

const AllBookings = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    // Simulated mock data fetching for all bookings
    setBookings([
      { id: 1, user: 'Alice', date: '2025-12-01', status: 'Confirmed' },
      { id: 2, user: 'Bob', date: '2025-12-02', status: 'Pending' },
    ]);
  }, []);

  const headers = ['ID', 'User', 'Date', 'Status'];

  return (
    <Layout>
      <h1>All Bookings</h1>
      <Table headers={headers} data={bookings} />
    </Layout>
  );
};

export default AllBookings;
