import { useState, useEffect, useCallback, useRef } from 'react';

const useNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [permission, setPermission] = useState(Notification.permission);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const audioRef = useRef(null);

  // Initialize notification sound
  useEffect(() => {
    audioRef.current = new Audio('/notification-sound.mp3');
    audioRef.current.volume = 0.3;
    
    // Load saved notifications
    const savedNotifications = localStorage.getItem('adminNotifications');
    if (savedNotifications) {
      try {
        const parsed = JSON.parse(savedNotifications);
        setNotifications(parsed);
        setUnreadCount(parsed.filter(n => !n.read).length);
      } catch (error) {
        console.error('Error loading notifications:', error);
      }
    }
  }, []);

  // Save notifications to localStorage
  useEffect(() => {
    if (notifications.length > 0) {
      localStorage.setItem('adminNotifications', JSON.stringify(notifications.slice(0, 100))); // Keep last 100
    }
  }, [notifications]);

  const requestPermission = useCallback(async () => {
    if ('Notification' in window) {
      const permission = await Notification.requestPermission();
      setPermission(permission);
      return permission;
    }
    return 'unsupported';
  }, []);

  const addNotification = useCallback((notification) => {
    const newNotification = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      read: false,
      priority: 'medium',
      ...notification
    };

    setNotifications(prev => [newNotification, ...prev.slice(0, 99)]);
    setUnreadCount(prev => prev + 1);

    // Play sound if enabled
    if (soundEnabled && audioRef.current) {
      audioRef.current.play().catch(e => console.log('Audio play failed:', e));
    }

    // Show browser notification if permission granted
    if (permission === 'granted' && Notification.permission === 'granted') {
      const browserNotification = new Notification(notification.title || 'New Notification', {
        body: notification.message,
        icon: notification.icon || '/notification-icon.png',
        badge: '/badge-icon.png',
        tag: 'admin-notification',
        requireInteraction: notification.priority === 'high',
        silent: !soundEnabled
      });

      browserNotification.onclick = () => {
        window.focus();
        browserNotification.close();
      };
    }

    return newNotification.id;
  }, [soundEnabled, permission]);

  const markAsRead = useCallback((notificationId) => {
    setNotifications(prev => prev.map(n => 
      n.id === notificationId ? { ...n, read: true } : n
    ));
    setUnreadCount(prev => Math.max(0, prev - 1));
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    setUnreadCount(0);
  }, []);

  const deleteNotification = useCallback((notificationId) => {
    const notification = notifications.find(n => n.id === notificationId);
    if (notification && !notification.read) {
      setUnreadCount(prev => Math.max(0, prev - 1));
    }
    setNotifications(prev => prev.filter(n => n.id !== notificationId));
  }, [notifications]);

  const clearAll = useCallback(() => {
    setNotifications([]);
    setUnreadCount(0);
    localStorage.removeItem('adminNotifications');
  }, []);

  const getFilteredNotifications = useCallback((filter = 'all') => {
    switch(filter) {
      case 'unread':
        return notifications.filter(n => !n.read);
      case 'high':
        return notifications.filter(n => n.priority === 'high');
      case 'system':
        return notifications.filter(n => n.type === 'system');
      case 'user':
        return notifications.filter(n => n.type === 'user');
      default:
        return notifications;
    }
  }, [notifications]);

  // Special notification types
  const notifyNewUser = useCallback((user) => {
    return addNotification({
      type: 'user',
      title: '👤 New User Registration',
      message: `${user.name} (${user.email}) registered as ${user.role}`,
      priority: 'medium',
      data: { userId: user.id, type: 'new_user' }
    });
  }, [addNotification]);

  const notifyNewContract = useCallback((contract) => {
    return addNotification({
      type: 'contract',
      title: '📝 New Contract Submitted',
      message: `Contract ${contract.contractId} needs approval`,
      priority: 'high',
      data: { contractId: contract.id, type: 'new_contract' }
    });
  }, [addNotification]);

  const notifySecurityAlert = useCallback((alert) => {
    return addNotification({
      type: 'security',
      title: '🚨 Security Alert',
      message: alert.message,
      priority: 'high',
      data: { ...alert, type: 'security_alert' }
    });
  }, [addNotification]);

  const notifySystemAlert = useCallback((alert) => {
    return addNotification({
      type: 'system',
      title: '⚙️ System Alert',
      message: alert.message,
      priority: alert.severity === 'critical' ? 'high' : 'medium',
      data: { ...alert, type: 'system_alert' }
    });
  }, [addNotification]);

  return {
    notifications,
    unreadCount,
    permission,
    soundEnabled,
    setSoundEnabled,
    requestPermission,
    addNotification,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    clearAll,
    getFilteredNotifications,
    notifyNewUser,
    notifyNewContract,
    notifySecurityAlert,
    notifySystemAlert
  };
};

export default useNotifications;