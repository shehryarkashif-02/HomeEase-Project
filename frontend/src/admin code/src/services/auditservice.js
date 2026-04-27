class AuditService {
  async logAction(action, target, details = {}) {
    const logEntry = {
      timestamp: new Date().toISOString(),
      adminId: localStorage.getItem('adminId'),
      action,
      target,
      details,
      ipAddress: await this.getClientIP()
    };

    return this.request('/audit/log', {
      method: 'POST',
      body: JSON.stringify(logEntry)
    });
  }

  async getLogs(params = {}) {
    const query = new URLSearchParams(params).toString();
    return this.request(`/audit/logs${query ? `?${query}` : ''}`);
  }

  async revertAction(logId) {
    return this.request(`/audit/${logId}/revert`, { method: 'POST' });
  }

  async getClientIP() {
    try {
      const response = await fetch('https://api.ipify.org?format=json');
      const data = await response.json();
      return data.ip;
    } catch (error) {
      return 'unknown';
    }
  }

  async request(endpoint, options = {}) {
    // Base request implementation
  }
}

export default new AuditService();