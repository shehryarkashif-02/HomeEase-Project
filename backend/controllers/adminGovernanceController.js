// backend/controllers/adminGovernanceController.js
// Reviews, Complaints, Notifications, Reports, Admin RBAC Accounts, Audit Logs, and Platform Settings
const pool = require("../config/db");
const { ADMIN_ROLES, ROLE_PERMISSIONS } = require("../config/rbac");
const { recordAdminAudit } = require("../utils/auditLogger");

// ======================== REVIEWS & FEEDBACK ========================
const listReviewsAdmin = async (req, res) => {
  try {
    const { rating } = req.query;
    const where = rating && rating !== "all" ? "WHERE f.rating = ?" : "";
    const params = rating && rating !== "all" ? [Number(rating)] : [];

    const [rows] = await pool.query(
      `SELECT f.id, f.booking_id, f.rating, f.comments, f.created_at,
              emp.name AS employer_name, stf.name AS employee_name, s.name AS service_name
       FROM feedback f
       LEFT JOIN users emp ON f.employer_id = emp.id
       LEFT JOIN users stf ON f.employee_id = stf.id
       LEFT JOIN bookings b ON f.booking_id = b.id
       LEFT JOIN jobs j ON b.job_id = j.id
       LEFT JOIN services s ON j.service_id = s.id
       ${where}
       ORDER BY f.created_at DESC`,
      params
    );
    res.json({ data: rows });
  } catch (err) {
    console.error("listReviewsAdmin error:", err);
    res.status(500).json({ message: "Failed to load reviews.", detail: err.message });
  }
};

const deleteReviewAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const [existing] = await pool.query("SELECT * FROM feedback WHERE id = ?", [id]);
    if (!existing.length) return res.status(404).json({ message: "Review not found" });

    await pool.query("DELETE FROM feedback WHERE id = ?", [id]);
    await recordAdminAudit({
      adminId: req.user.id,
      adminEmail: req.user.email,
      action: "REVIEW_REMOVED",
      entityType: "feedback",
      entityId: id,
      previousValue: existing[0],
      ipAddress: req.ip,
    });
    res.json({ message: "Review removed" });
  } catch (err) {
    console.error("deleteReviewAdmin error:", err);
    res.status(500).json({ message: "Failed to remove review.", detail: err.message });
  }
};

// ======================== COMPLAINTS & SUPPORT ========================
const listComplaintsAdmin = async (req, res) => {
  try {
    const { status, category } = req.query;
    const conditions = [];
    const params = [];
    if (status && status !== "all") {
      conditions.push("c.status = ?");
      params.push(status);
    }
    if (category && category !== "all") {
      conditions.push("c.category = ?");
      params.push(category);
    }
    const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
    const [rows] = await pool.query(
      `SELECT c.*, u.name AS reporter_name, u.role AS reporter_role, u.phone AS reporter_phone
       FROM complaints c
       JOIN users u ON c.user_id = u.id
       ${where}
       ORDER BY c.created_at DESC`,
      params
    );
    res.json({ data: rows });
  } catch (err) {
    console.error("listComplaintsAdmin error:", err);
    res.status(500).json({ message: "Failed to load complaints.", detail: err.message });
  }
};

const updateComplaintAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, internal_notes, resolution_summary } = req.body;
    const resolvedClause = status === "resolved" ? ", resolved_at = NOW()" : "";

    const [r] = await pool.query(
      `UPDATE complaints
       SET status = COALESCE(?, status),
           internal_notes = COALESCE(?, internal_notes),
           resolution_summary = COALESCE(?, resolution_summary),
           assigned_admin_id = ?
           ${resolvedClause}
       WHERE id = ?`,
      [status || null, internal_notes ?? null, resolution_summary ?? null, req.user.id, id]
    );
    if (r.affectedRows === 0) return res.status(404).json({ message: "Complaint not found" });

    await recordAdminAudit({
      adminId: req.user.id,
      adminEmail: req.user.email,
      action: "COMPLAINT_UPDATED",
      entityType: "complaint",
      entityId: id,
      updatedValue: { status, resolution_summary },
      ipAddress: req.ip,
    });
    res.json({ message: "Complaint updated" });
  } catch (err) {
    console.error("updateComplaintAdmin error:", err);
    res.status(500).json({ message: "Failed to update complaint.", detail: err.message });
  }
};

// ======================== NOTIFICATIONS CENTER ========================
const listNotificationsAdmin = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT n.id, n.user_id, u.name AS recipient_name, u.role AS recipient_role,
              n.message, n.is_read, n.created_at
       FROM notifications n
       LEFT JOIN users u ON n.user_id = u.id
       ORDER BY n.created_at DESC
       LIMIT 150`
    );
    res.json({ data: rows });
  } catch (err) {
    console.error("listNotificationsAdmin error:", err);
    res.status(500).json({ message: "Failed to load notifications.", detail: err.message });
  }
};

const broadcastNotificationAdmin = async (req, res) => {
  try {
    const { audience = "all", userId, message } = req.body;
    if (!message || !message.trim()) {
      return res.status(400).json({ message: "Notification message is required." });
    }

    let targets = [];
    if (audience === "individual" && userId) {
      targets = [{ id: Number(userId) }];
    } else if (audience === "employers") {
      [targets] = await pool.query("SELECT id FROM users WHERE role = 'employer'");
    } else if (audience === "employees") {
      [targets] = await pool.query("SELECT id FROM users WHERE role = 'employee'");
    } else {
      [targets] = await pool.query("SELECT id FROM users WHERE role IN ('employer', 'employee')");
    }

    for (const t of targets) {
      await pool.query("INSERT INTO notifications (user_id, message) VALUES (?, ?)", [t.id, message.trim()]);
    }

    const io = req.app.get("io");
    if (io) {
      io.emit("platformNotification", { audience, message: message.trim(), sentAt: new Date().toISOString() });
    }

    await recordAdminAudit({
      adminId: req.user.id,
      adminEmail: req.user.email,
      action: "NOTIFICATION_BROADCAST",
      entityType: "notification",
      updatedValue: { audience, recipients: targets.length },
      ipAddress: req.ip,
    });

    res.status(201).json({ message: `Notification sent to ${targets.length} recipient(s).`, count: targets.length });
  } catch (err) {
    console.error("broadcastNotificationAdmin error:", err);
    res.status(500).json({ message: "Failed to send notification.", detail: err.message });
  }
};

// ======================== REPORTS & EXPORTS ========================
const generateReportAdmin = async (req, res) => {
  try {
    const { type } = req.params;
    const { dateFrom, dateTo } = req.query;
    const dateFilter = dateFrom && dateTo ? "WHERE created_at BETWEEN ? AND ?" : "";
    const params = dateFrom && dateTo ? [`${dateFrom} 00:00:00`, `${dateTo} 23:59:59`] : [];

    const queries = {
      users: `SELECT id, name, email, phone, role, city, created_at FROM users ${dateFilter} ORDER BY created_at DESC`,
      employees: `SELECT id, name, email, phone, city, created_at FROM users WHERE role = 'employee' ${dateFrom && dateTo ? "AND created_at BETWEEN ? AND ?" : ""} ORDER BY created_at DESC`,
      employers: `SELECT id, name, email, phone, city, created_at FROM users WHERE role = 'employer' ${dateFrom && dateTo ? "AND created_at BETWEEN ? AND ?" : ""} ORDER BY created_at DESC`,
      bookings: `SELECT id, job_id, employer_id, employee_id, status, created_at FROM bookings ${dateFilter} ORDER BY created_at DESC`,
      revenue: `SELECT id, payer_id, payee_id, amount, admin_fee_total, method, status, payment_type, created_at FROM payments ${dateFilter} ORDER BY created_at DESC`,
      payroll: `SELECT id, payer_id, payee_id, amount, admin_fee_total, status, created_at FROM payments WHERE payment_type = 'monthly' ${dateFrom && dateTo ? "AND created_at BETWEEN ? AND ?" : ""} ORDER BY created_at DESC`,
      attendance: `SELECT id, user_id, status, check_in, check_out, created_at FROM attendance ${dateFilter} ORDER BY created_at DESC`,
      verifications: `SELECT id, user_id, doc_type, doc_number, status, uploaded_at FROM user_documents ORDER BY uploaded_at DESC`,
      services: `SELECT s.id, s.name, COUNT(b.id) AS total_bookings FROM services s LEFT JOIN jobs j ON j.service_id = s.id LEFT JOIN bookings b ON b.job_id = j.id GROUP BY s.id, s.name ORDER BY total_bookings DESC`,
      cities: `SELECT city, COUNT(*) AS total_users FROM users GROUP BY city`,
    };

    const sql = queries[type];
    if (!sql) return res.status(400).json({ message: `Unknown report type: ${type}` });

    const [rows] = await pool.query(sql, type === "verifications" || type === "services" || type === "cities" ? [] : params);
    res.json({ type, generatedAt: new Date().toISOString(), count: rows.length, data: rows });
  } catch (err) {
    console.error("generateReportAdmin error:", err);
    res.status(500).json({ message: "Failed to generate report.", detail: err.message });
  }
};

// ======================== ADMIN ACCOUNTS & RBAC ========================
const listAdminAccounts = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT id, name, email, phone, city,
              COALESCE(admin_role, 'super_admin') AS admin_role,
              COALESCE(status, 'active') AS status,
              created_at, last_active_at
       FROM users WHERE role = 'admin'
       ORDER BY created_at ASC`
    );
    res.json({ data: rows, roles: ADMIN_ROLES, permissionsMatrix: ROLE_PERMISSIONS });
  } catch (err) {
    console.error("listAdminAccounts error:", err);
    res.status(500).json({ message: "Failed to load admin accounts.", detail: err.message });
  }
};

const updateAdminRole = async (req, res) => {
  try {
    const targetId = Number(req.params.id);
    const { admin_role } = req.body;
    if (!Object.values(ADMIN_ROLES).includes(admin_role)) {
      return res.status(400).json({ message: "Invalid admin_role." });
    }
    if (targetId === req.user.id) {
      return res.status(400).json({ message: "Safeguard: You cannot demote your own admin role." });
    }
    await pool.query("UPDATE users SET admin_role = ? WHERE id = ? AND role = 'admin'", [admin_role, targetId]);
    await recordAdminAudit({
      adminId: req.user.id,
      adminEmail: req.user.email,
      action: "ADMIN_ROLE_UPDATED",
      entityType: "admin_account",
      entityId: targetId,
      updatedValue: { admin_role },
      ipAddress: req.ip,
    });
    res.json({ message: `Admin role updated to ${admin_role}` });
  } catch (err) {
    console.error("updateAdminRole error:", err);
    res.status(500).json({ message: "Failed to update admin role.", detail: err.message });
  }
};

// ======================== AUDIT LOGS ========================
const listAuditLogsAdmin = async (req, res) => {
  try {
    const { action, entityType } = req.query;
    const conditions = [];
    const params = [];
    if (action) {
      conditions.push("action ILIKE ?");
      params.push(`%${action}%`);
    }
    if (entityType && entityType !== "all") {
      conditions.push("entity_type = ?");
      params.push(entityType);
    }
    const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
    const [rows] = await pool.query(
      `SELECT id, admin_id, admin_email, action, entity_type, entity_id,
              previous_value, updated_value, ip_address, created_at
       FROM admin_audit_logs
       ${where}
       ORDER BY created_at DESC
       LIMIT 200`,
      params
    );
    res.json({ data: rows });
  } catch (err) {
    console.error("listAuditLogsAdmin error:", err);
    res.status(500).json({ message: "Failed to load audit logs.", detail: err.message });
  }
};

// ======================== PLATFORM SETTINGS ========================
const ALLOWED_SETTING_KEYS = new Set([
  "platform_name",
  "support_email",
  "support_phone",
  "active_cities",
  "platform_fee_percent",
  "employer_fee_percent",
  "employee_fee_percent",
  "payroll_day_of_month",
  "require_cnic_before_booking",
  "free_replacement_window_days",
  "email_notifications_enabled",
  "socket_notifications_enabled",
]);

const getPlatformSettings = async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT setting_key, setting_value, category, updated_at FROM platform_settings ORDER BY category, setting_key"
    );
    res.json({ data: rows });
  } catch (err) {
    console.error("getPlatformSettings error:", err);
    res.status(500).json({ message: "Failed to load platform settings.", detail: err.message });
  }
};

const updatePlatformSettings = async (req, res) => {
  try {
    const updates = req.body.settings;
    if (!updates || typeof updates !== "object") {
      return res.status(400).json({ message: "Invalid settings payload." });
    }

    const applied = {};
    for (const [key, value] of Object.entries(updates)) {
      if (!ALLOWED_SETTING_KEYS.has(key)) continue;
      await pool.query(
        `INSERT INTO platform_settings (setting_key, setting_value, updated_by)
         VALUES (?, ?, ?)
         ON CONFLICT (setting_key) DO UPDATE SET setting_value = EXCLUDED.setting_value, updated_by = EXCLUDED.updated_by, updated_at = NOW()`,
        [key, String(value), req.user.id]
      );
      applied[key] = String(value);
    }

    await recordAdminAudit({
      adminId: req.user.id,
      adminEmail: req.user.email,
      action: "SETTINGS_UPDATED",
      entityType: "platform_settings",
      updatedValue: applied,
      ipAddress: req.ip,
    });

    res.json({ message: "Platform settings saved", updated: applied });
  } catch (err) {
    console.error("updatePlatformSettings error:", err);
    res.status(500).json({ message: "Failed to save settings.", detail: err.message });
  }
};

module.exports = {
  listReviewsAdmin,
  deleteReviewAdmin,
  listComplaintsAdmin,
  updateComplaintAdmin,
  listNotificationsAdmin,
  broadcastNotificationAdmin,
  generateReportAdmin,
  listAdminAccounts,
  updateAdminRole,
  listAuditLogsAdmin,
  getPlatformSettings,
  updatePlatformSettings,
};
