class BackupService {
  async createBackup(type = 'full') {
    return this.request('/backup/create', {
      method: 'POST',
      body: JSON.stringify({ type })
    });
  }

  async getBackups() {
    return this.request('/backup/list');
  }

  async restoreBackup(backupId) {
    return this.request(`/backup/${backupId}/restore`, {
      method: 'POST'
    });
  }

  async deleteBackup(backupId) {
    return this.request(`/backup/${backupId}`, {
      method: 'DELETE'
    });
  }

  async verifyBackup(backupId) {
    return this.request(`/backup/${backupId}/verify`);
  }

  async updateSchedule(schedule) {
    return this.request('/backup/schedule', {
      method: 'PUT',
      body: JSON.stringify(schedule)
    });
  }

  async request(endpoint, options = {}) {
    // Base request implementation
  }
}

export default new BackupService();