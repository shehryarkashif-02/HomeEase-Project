const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api';

class AdminAPI {
  constructor() {
    this.token = localStorage.getItem('adminToken');
  }

  setToken(token) {
    this.token = token;
    localStorage.setItem('adminToken', token);
  }

  clearToken() {
    this.token = null;
    localStorage.removeItem('adminToken');
  }

  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers
    };
    
    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }
    
    const config = {
      ...options,
      headers
    };
    
    try {
      const response = await fetch(url, config);
      
      if (response.status === 401) {
        // Unauthorized - token expired
        this.clearToken();
        window.location.href = '/admin/login';
        throw new Error('Session expired');
      }
      
      if (response.status === 403) {
        throw new Error('Access denied');
      }
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Request failed');
      }
      
      return data;
    } catch (error) {
      console.error(`API Error (${endpoint}):`, error);
      throw error;
    }
  }

  // Authentication
  async login(email, password) {
    return this.request('/admin/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
  }

  async verify2FA(code) {
    return this.request('/admin/verify-2fa', {
      method: 'POST',
      body: JSON.stringify({ code })
    });
  }

  async logout() {
    await this.request('/admin/logout', { method: 'POST' });
    this.clearToken();
  }

  // Users
  async getUsers(params = {}) {
    const query = new URLSearchParams(params).toString();
    return this.request(`/admin/users${query ? `?${query}` : ''}`);
  }

  async getUser(userId) {
    return this.request(`/admin/users/${userId}`);
  }

  async approveUser(userId, data = {}) {
    return this.request(`/admin/users/${userId}/approve`, {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  async rejectUser(userId, reason) {
    return this.request(`/admin/users/${userId}/reject`, {
      method: 'POST',
      body: JSON.stringify({ reason })
    });
  }

  async blockUser(userId, reason) {
    return this.request(`/admin/users/${userId}/block`, {
      method: 'POST',
      body: JSON.stringify({ reason })
    });
  }

  async deleteUser(userId) {
    return this.request(`/admin/users/${userId}`, {
      method: 'DELETE'
    });
  }

  // Contracts
  async getContracts(params = {}) {
    const query = new URLSearchParams(params).toString();
    return this.request(`/admin/contracts${query ? `?${query}` : ''}`);
  }

  async approveContract(contractId) {
    return this.request(`/admin/contracts/${contractId}/approve`, {
      method: 'POST'
    });
  }

  async rejectContract(contractId, reason) {
    return this.request(`/admin/contracts/${contractId}/reject`, {
      method: 'POST',
      body: JSON.stringify({ reason })
    });
  }

  // Attendance
  async getAttendance(params = {}) {
    const query = new URLSearchParams(params).toString();
    return this.request(`/admin/attendance${query ? `?${query}` : ''}`);
  }

  // Employee of Month
  async getEmployeeOfMonthCandidates(category) {
    return this.request(`/admin/employee-of-month/candidates?category=${category}`);
  }

  async selectEmployeeOfMonth(data) {
    return this.request('/admin/employee-of-month/select', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  // Analytics
  async getDashboardStats() {
    return this.request('/admin/analytics/dashboard');
  }

  async getSignupAnalytics(params = {}) {
    const query = new URLSearchParams(params).toString();
    return this.request(`/admin/analytics/signups${query ? `?${query}` : ''}`);
  }

  // Fraud Detection
  async getSuspiciousActivities() {
    return this.request('/admin/fraud/activities');
  }

  async getDuplicateAccounts() {
    return this.request('/admin/fraud/duplicates');
  }

  // System
  async getSystemHealth() {
    return this.request('/admin/system/health');
  }

  async backupDatabase() {
    return this.request('/admin/system/backup', {
      method: 'POST'
    });
  }

  async getAuditLogs(params = {}) {
    const query = new URLSearchParams(params).toString();
    return this.request(`/admin/audit${query ? `?${query}` : ''}`);
  }

  // Bulk Operations
  async bulkAction(action, userIds, data = {}) {
    return this.request('/admin/bulk/action', {
      method: 'POST',
      body: JSON.stringify({ action, userIds, ...data })
    });
  }

  async sendBulkEmail(users, subject, content) {
    return this.request('/admin/bulk/email', {
      method: 'POST',
      body: JSON.stringify({ users, subject, content })
    });
  }
}

export default new AdminAPI();
