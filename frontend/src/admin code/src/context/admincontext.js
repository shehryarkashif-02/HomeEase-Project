import React, { createContext, useState, useContext } from 'react';

const AdminContext = createContext();

export const useAdmin = () => useContext(AdminContext);

export const AdminProvider = ({ children }) => {
  const [adminData, setAdminData] = useState({
    permissions: ['view', 'edit', 'delete', 'approve', 'manage'],
    role: 'super_admin',
    sessionTimeout: 30,
    lastActivity: Date.now()
  });

  const [notifications, setNotifications] = useState([]);
  const [pendingActions, setPendingActions] = useState([]);

  const addNotification = (notification) => {
    setNotifications(prev => [notification, ...prev.slice(0, 49)]); // Keep last 50
  };

  const markNotificationAsRead = (id) => {
    setNotifications(prev => prev.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const addPendingAction = (action) => {
    setPendingActions(prev => [...prev, action]);
  };

  const completePendingAction = (id) => {
    setPendingActions(prev => prev.filter(action => action.id !== id));
  };

  const hasPermission = (permission) => {
    return adminData.permissions.includes(permission);
  };

  const updateLastActivity = () => {
    setAdminData(prev => ({ ...prev, lastActivity: Date.now() }));
  };

  return (
    <AdminContext.Provider value={{
      adminData,
      notifications,
      pendingActions,
      addNotification,
      markNotificationAsRead,
      clearNotifications,
      addPendingAction,
      completePendingAction,
      hasPermission,
      updateLastActivity
    }}>
      {children}
    </AdminContext.Provider>
  );
};