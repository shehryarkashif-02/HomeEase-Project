const useAuditLogger = () => {
  const logAction = (action, target, details = {}) => {
    const auditLog = {
      timestamp: new Date().toISOString(),
      action,
      target,
      details,
      adminId: localStorage.getItem('adminId'),
      ipAddress: 'detected' // Get from headers
    };

    // Send to API
    fetch('/api/admin/audit/log', {
      method: 'POST',
      body: JSON.stringify(auditLog)
    });
  };

  return { logAction };
};
export default useAuditLogger;