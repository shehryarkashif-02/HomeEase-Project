import React, { useState, useEffect } from 'react';
import '../../../styles/dashboard.css';
import '../../../styles/admin-components.css';
import '../../../styles/table.css';

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    setBookings([
      { id: '#B001', employee: 'John Doe', employer: 'Ahmed Family', service: 'Cook', date: '2026-02-15', time: '09:00 AM', status: 'active', amount: 'Rs. 5,000' },
      { id: '#B002', employee: 'Jane Smith', employer: 'Khan Family', service: 'Maid', date: '2026-02-15', time: '10:00 AM', status: 'active', amount: 'Rs. 3,500' },
      { id: '#B003', employee: 'Ali Khan', employer: 'Ali Family', service: 'Driver', date: '2026-02-14', time: '02:00 PM', status: 'completed', amount: 'Rs. 4,200' },
      { id: '#B004', employee: 'Sara Ahmed', employer: 'Usman Traders', service: 'Security Guard', date: '2026-02-14', time: '08:00 PM', status: 'pending', amount: 'Rs. 6,000' },
    ]);
  }, []);

  const filteredBookings = filter === 'all' ? bookings : bookings.filter(b => b.status === filter);

  return (
    <div className="admin-dashboard">
      <h1 className="dashboard-title">Active Bookings</h1>
      <p className="dashboard-subtitle">Manage all service bookings</p>

      <div className="filter-bar">
        <select className="filter-select" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All Bookings</option>
          <option value="active">Active</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <div className="table-card">
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Employee</th>
              <th>Employer</th>
              <th>Service</th>
              <th>Date</th>
              <th>Time</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredBookings.map(booking => (
              <tr key={booking.id}>
                <td>{booking.id}</td>
                <td>{booking.employee}</td>
                <td>{booking.employer}</td>
                <td>{booking.service}</td>
                <td>{booking.date}</td>
                <td>{booking.time}</td>
                <td>{booking.amount}</td>
                <td><span className={`status ${booking.status}`}>{booking.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminBookings;