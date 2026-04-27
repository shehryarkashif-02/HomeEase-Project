export const logAdminAction = async (action, target, details = {}) => {
  const logEntry = {
    timestamp: new Date().toISOString(),
    adminId: localStorage.getItem('adminId'),
    action,
    target,
    details,
    ipAddress: await getClientIP(),
    userAgent: navigator.userAgent
  };

  try {
    await fetch('/api/admin/audit/log', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(logEntry)
    });
  } catch (error) {
    console.error('Failed to log action:', error);
  }
};

const getClientIP = async () => {
  try {
    const response = await fetch('https://api.ipify.org?format=json');
    const data = await response.json();
    return data.ip;
  } catch (error) {
    return 'unknown';
  }
};