import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/admin-components.css';

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchNotifications = async () => {
    try {
      const response = await fetch('/api/notifications');
      const data = await response.json();
      setNotifications(data);
    } catch (error) {
      console.error('Error fetching notifications:', error);
      // Fallback data
      setNotifications([
        { id: 1, icon: '👤', message: 'New user registered: Ahmed Khan', time: '2 min ago', read: false, link: '/admin/users' },
        { id: 2, icon: '📄', message: 'Contract approved: #CT-2026-001', time: '5 min ago', read: false, link: '/admin/contracts' },
        { id: 3, icon: '💰', message: 'Payment received: Rs. 5,000', time: '10 min ago', read: true, link: '/admin/revenue' }
      ]);
    }
  };

  const markAsRead = async (id) => {
    try {
      await fetch(`/api/notifications/${id}/read`, { method: 'POST' });
    } catch (error) {
      console.error('Error marking as read:', error);
    }
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllAsRead = async () => {
    try {
      await fetch('/api/notifications/read-all', { method: 'POST' });
    } catch (error) {
      console.error('Error marking all as read:', error);
    }
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  return (
    <div className="notifications-panel" style={{ padding: '24px' }}>
      <div className="notifications-header" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <h3>Notifications</h3>
        <button onClick={markAllAsRead} className="btn-link" style={{ background: 'none', border: 'none', color: '#0f766e', cursor: 'pointer' }}>
          Mark all as read
        </button>
      </div>
      
      <div className="notifications-list">
        {notifications.length === 0 ? (
          <p className="no-notifications">No new notifications</p>
        ) : (
          notifications.map(notification => (
            <div 
              key={notification.id} 
              className={`notification-item ${!notification.read ? 'unread' : ''}`}
              onClick={() => {
                markAsRead(notification.id);
                navigate(notification.link);
              }}
              style={{ 
                padding: '15px', 
                background: notification.read ? 'white' : '#f0f9ff',
                borderLeft: notification.read ? 'none' : '4px solid #0f766e',
                marginBottom: '10px',
                borderRadius: '8px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '15px'
              }}
            >
              <div className="notification-icon" style={{ fontSize: '24px' }}>{notification.icon}</div>
              <div className="notification-content" style={{ flex: 1 }}>
                <p style={{ margin: '0 0 5px' }}>{notification.message}</p>
                <small style={{ color: '#666' }}>{notification.time}</small>
              </div>
              {!notification.read && <span className="unread-dot" style={{ width: '10px', height: '10px', background: '#0f766e', borderRadius: '50%' }}></span>}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Notifications;