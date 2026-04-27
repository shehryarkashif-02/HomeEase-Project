import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const notificationService = {
  // Get all notifications
  getNotifications: async () => {
    try {
      const response = await axios.get(`${API_URL}/notifications`, {
        headers: getAuthHeader()
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching notifications:', error);
      return [];
    }
  },

  // Get unread count
  getUnreadCount: async () => {
    try {
      const response = await axios.get(`${API_URL}/notifications/count`, {
        headers: getAuthHeader()
      });
      return response.data.count;
    } catch (error) {
      console.error('Error fetching count:', error);
      return 0;
    }
  },

  // Mark as read
  markAsRead: async (id) => {
    try {
      await axios.post(`${API_URL}/notifications/${id}/read`, {}, {
        headers: getAuthHeader()
      });
      return true;
    } catch (error) {
      console.error('Error marking as read:', error);
      return false;
    }
  },

  // Mark all as read
  markAllAsRead: async () => {
    try {
      await axios.post(`${API_URL}/notifications/read-all`, {}, {
        headers: getAuthHeader()
      });
      return true;
    } catch (error) {
      console.error('Error marking all as read:', error);
      return false;
    }
  }
};

export default notificationService;