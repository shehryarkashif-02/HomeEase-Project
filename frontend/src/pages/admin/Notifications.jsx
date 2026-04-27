// src/pages/admin/Notifications.jsx
import React, { useState, useEffect } from 'react';
import Layout from '../../components/Layout';

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    // Mock data fetching logic
    setNotifications([
      { id: 1, message: 'New booking confirmed by Alice' },
      { id: 2, message: 'Payment due for booking #101' },
      { id: 3, message: 'New user registered: Bob' },
    ]);
  }, []);

  return (
    <Layout>
      <h1>Notifications</h1>
      <ul>
        {notifications.map((notification) => (
          <li key={notification.id}>{notification.message}</li>
        ))}
      </ul>
    </Layout>
  );
};

export default Notifications;
