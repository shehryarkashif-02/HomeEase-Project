export const createBackup = async (type = 'full') => {
  try {
    const response = await fetch('/api/admin/backup/create', {
      method: 'POST',
      body: JSON.stringify({ type })
    });
    return await response.json();
  } catch (error) {
    throw new Error('Backup creation failed');
  }
};

export const restoreBackup = async (backupId) => {
  try {
    const response = await fetch(`/api/admin/backup/${backupId}/restore`, {
      method: 'POST'
    });
    return await response.json();
  } catch (error) {
    throw new Error('Restore failed');
  }
};

export const exportData = async (format, tables = []) => {
  try {
    const response = await fetch('/api/admin/export', {
      method: 'POST',
      body: JSON.stringify({ format, tables })
    });
    return await response.blob();
  } catch (error) {
    throw new Error('Export failed');
  }
};