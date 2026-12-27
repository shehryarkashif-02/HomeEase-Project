// backend/utils/auditLogger.js
// Immutable admin audit log writer (fails safely without crashing business actions)
const pool = require("../config/db");

async function recordAdminAudit({
  adminId,
  adminEmail = null,
  action,
  entityType,
  entityId = null,
  previousValue = null,
  updatedValue = null,
  metadata = null,
  ipAddress = null,
}) {
  if (!adminId || !action || !entityType) return;

  try {
    await pool.query(
      `INSERT INTO admin_audit_logs
       (admin_id, admin_email, action, entity_type, entity_id, previous_value, updated_value, metadata, ip_address)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        adminId,
        adminEmail,
        action,
        entityType,
        entityId !== null ? String(entityId) : null,
        previousValue ? JSON.stringify(previousValue) : null,
        updatedValue ? JSON.stringify(updatedValue) : null,
        metadata ? JSON.stringify(metadata) : null,
        ipAddress,
      ]
    );
  } catch (err) {
    // Log warning without crashing primary workflow if migration hasn't been applied yet
    console.warn("auditLogger: could not persist audit log:", err.message);
  }
}

module.exports = { recordAdminAudit };
