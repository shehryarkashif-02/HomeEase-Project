import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Add token to requests
const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const adminService = {
  // Dashboard Stats
  getDashboardStats: async () => {
    try {
      const response = await axios.get(`${API_URL}/admin/stats`, {
        headers: getAuthHeader()
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching stats:', error);
      // Return null on error, let component handle fallback
      return null;
    }
  },

  // Pending Approvals
  getPendingApprovals: async () => {
    try {
      const response = await axios.get(`${API_URL}/admin/pending-approvals`, {
        headers: getAuthHeader()
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching approvals:', error);
      return [];
    }
  },

  // Approve User
  approveUser: async (userId) => {
    try {
      const response = await axios.post(`${API_URL}/admin/approve-user/${userId}`, {}, {
        headers: getAuthHeader()
      });
      return response.data;
    } catch (error) {
      console.error('Error approving user:', error);
      throw error;
    }
  },

  // Reject User
  rejectUser: async (userId) => {
    try {
      const response = await axios.post(`${API_URL}/admin/reject-user/${userId}`, {}, {
        headers: getAuthHeader()
      });
      return response.data;
    } catch (error) {
      console.error('Error rejecting user:', error);
      throw error;
    }
  },

  // Get Contracts
  getContracts: async () => {
    try {
      const response = await axios.get(`${API_URL}/admin/contracts`, {
        headers: getAuthHeader()
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching contracts:', error);
      return [];
    }
  },

  // Get Revenue Data
  getRevenueData: async () => {
    try {
      const response = await axios.get(`${API_URL}/admin/revenue`, {
        headers: getAuthHeader()
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching revenue:', error);
      return { labels: [], values: [] };
    }
  },

  // Get Recent Activity
  getRecentActivity: async () => {
    try {
      const response = await axios.get(`${API_URL}/admin/recent-activity`, {
        headers: getAuthHeader()
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching activity:', error);
      return [];
    }
  },

  // Get Security Logs
  getSecurityLogs: async () => {
    try {
      const response = await axios.get(`${API_URL}/admin/security-logs`, {
        headers: getAuthHeader()
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching security logs:', error);
      return [];
    }
  },

  // Get Live Tracking
  getLiveTracking: async () => {
    try {
      const response = await axios.get(`${API_URL}/admin/live-tracking`, {
        headers: getAuthHeader()
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching live tracking:', error);
      return [];
    }
  },

  // Get Video Interviews
  getVideoInterviews: async () => {
    try {
      const response = await axios.get(`${API_URL}/admin/video-interviews`, {
        headers: getAuthHeader()
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching video interviews:', error);
      return [];
    }
  }
};

export default adminService;