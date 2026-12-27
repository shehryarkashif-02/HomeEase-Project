// backend/controllers/adminPeopleController.js
// Paginated server-side CRUD for Users, Employees, and Employers
const bcrypt = require("bcryptjs");
const pool = require("../config/db");
const { recordAdminAudit } = require("../utils/auditLogger");

function parsePagination(query) {
  const page = Math.max(1, parseInt(query.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(query.limit, 10) || 15));
  return { page, limit, offset: (page - 1) * limit };
}

// GET /api/admin/users
const listUsers = async (req, res) => {
  try {
    const { role, city, status, search, dateFrom, dateTo } = req.query;
    const { page, limit, offset } = parsePagination(req.query);

    const conditions = [];
    const params = [];

    if (role && role !== "all") {
      conditions.push("role = ?");
      params.push(role);
    }
    if (city && city !== "all") {
      conditions.push("city = ?");
      params.push(city);
    }
    if (status && status !== "all") {
      conditions.push("COALESCE(status, 'active') = ?");
      params.push(status);
    }
    if (search) {
      conditions.push("(name ILIKE ? OR email ILIKE ? OR COALESCE(phone, '') ILIKE ?)");
      const like = `%${search}%`;
      params.push(like, like, like);
    }
    if (dateFrom) {
      conditions.push("created_at >= ?");
      params.push(`${dateFrom} 00:00:00`);
    }
    if (dateTo) {
      conditions.push("created_at <= ?");
      params.push(`${dateTo} 23:59:59`);
    }

    const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

    const [[{ total }]] = await pool.query(`SELECT COUNT(*) AS total FROM users ${where}`, params);
    const [rows] = await pool.query(
      `SELECT id, name, email, phone, role, admin_role, city, bio,
              COALESCE(status, 'active') AS status,
              COALESCE(cnic_verified, 'pending') AS cnic_verified,
              created_at, last_active_at
       FROM users ${where}
       ORDER BY created_at DESC
       LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );

    res.json({ data: rows, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) || 1 } });
  } catch (err) {
    console.error("listUsers error:", err);
    res.status(500).json({ message: "Failed to fetch users.", detail: err.message });
  }
};

// GET /api/admin/users/:id/profile
const getUserProfile = async (req, res) => {
  try {
    const userId = req.params.id;
    const [users] = await pool.query(
      `SELECT id, name, email, phone, role, admin_role, city, bio,
              COALESCE(status, 'active') AS status,
              COALESCE(cnic_verified, 'pending') AS cnic_verified,
              created_at, last_active_at
       FROM users WHERE id = ?`,
      [userId]
    );
    if (!users.length) return res.status(404).json({ message: "User not found" });

    const [bookings] = await pool
      .query(
        `SELECT b.id, b.status, b.created_at, j.description, s.name AS service_name
         FROM bookings b
         LEFT JOIN jobs j ON b.job_id = j.id
         LEFT JOIN services s ON j.service_id = s.id
         WHERE b.employer_id = ? OR b.employee_id = ?
         ORDER BY b.created_at DESC LIMIT 20`,
        [userId, userId]
      )
      .catch(() => [[]]);

    const [payments] = await pool
      .query(
        `SELECT id, amount, method, status, payment_type, created_at
         FROM payments WHERE payer_id = ? OR payee_id = ?
         ORDER BY created_at DESC LIMIT 20`,
        [userId, userId]
      )
      .catch(() => [[]]);

    const [documents] = await pool
      .query(
        `SELECT id, doc_type, doc_number, status, uploaded_at
         FROM user_documents WHERE user_id = ?
         ORDER BY uploaded_at DESC`,
        [userId]
      )
      .catch(() => [[]]);

    res.json({ user: users[0], bookings, payments, documents });
  } catch (err) {
    console.error("getUserProfile error:", err);
    res.status(500).json({ message: "Failed to fetch user profile.", detail: err.message });
  }
};

// POST /api/admin/users
const createUserByAdmin = async (req, res) => {
  try {
    const { name, email, password, phone, role = "employer", city = "Islamabad", admin_role = null } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email, and password are required." });
    }
    const [existing] = await pool.query("SELECT id FROM users WHERE email = ?", [email]);
    if (existing.length) return res.status(409).json({ message: "Email is already registered." });

    const hashed = await bcrypt.hash(password, 10);
    const [result] = await pool.query(
      `INSERT INTO users (name, email, password, role, phone, city) VALUES (?, ?, ?, ?, ?, ?)`,
      [name, email, hashed, role, phone || null, city]
    );

    if (role === "admin" && admin_role) {
      await pool.query("UPDATE users SET admin_role = ? WHERE id = ?", [admin_role, result.insertId]).catch(() => {});
    }

    await recordAdminAudit({
      adminId: req.user.id,
      adminEmail: req.user.email,
      action: "USER_CREATED",
      entityType: "user",
      entityId: result.insertId,
      updatedValue: { name, email, role, city },
      ipAddress: req.ip,
    });

    res.status(201).json({ message: "User created successfully", id: result.insertId });
  } catch (err) {
    console.error("createUserByAdmin error:", err);
    res.status(500).json({ message: "Failed to create user.", detail: err.message });
  }
};

// PUT /api/admin/users/:id
const updateUserByAdmin = async (req, res) => {
  try {
    const userId = req.params.id;
    const { name, email, phone, city, role, bio } = req.body;
    const [existing] = await pool.query("SELECT id, name, email, phone, city, role FROM users WHERE id = ?", [userId]);
    if (!existing.length) return res.status(404).json({ message: "User not found" });

    await pool.query(
      `UPDATE users SET
         name = COALESCE(?, name),
         email = COALESCE(?, email),
         phone = COALESCE(?, phone),
         city = COALESCE(?, city),
         role = COALESCE(?, role),
         bio = COALESCE(?, bio)
       WHERE id = ?`,
      [name || null, email || null, phone || null, city || null, role || null, bio || null, userId]
    );

    await recordAdminAudit({
      adminId: req.user.id,
      adminEmail: req.user.email,
      action: "USER_UPDATED",
      entityType: "user",
      entityId: userId,
      previousValue: existing[0],
      updatedValue: { name, email, phone, city, role },
      ipAddress: req.ip,
    });

    res.json({ message: "User updated successfully" });
  } catch (err) {
    console.error("updateUserByAdmin error:", err);
    res.status(500).json({ message: "Failed to update user.", detail: err.message });
  }
};

// PATCH /api/admin/users/:id/status
const updateUserStatus = async (req, res) => {
  try {
    const userId = Number(req.params.id);
    const { status, reason } = req.body;
    if (!["active", "inactive", "suspended"].includes(status)) {
      return res.status(400).json({ message: "Invalid status. Use active, inactive, or suspended." });
    }
    if (userId === req.user.id && status !== "active") {
      return res.status(400).json({ message: "You cannot deactivate or suspend your own admin account." });
    }

    const [existing] = await pool.query("SELECT id, COALESCE(status, 'active') AS status FROM users WHERE id = ?", [userId]);
    if (!existing.length) return res.status(404).json({ message: "User not found" });

    await pool.query("UPDATE users SET status = ? WHERE id = ?", [status, userId]);

    await recordAdminAudit({
      adminId: req.user.id,
      adminEmail: req.user.email,
      action: `USER_STATUS_${status.toUpperCase()}`,
      entityType: "user",
      entityId: userId,
      previousValue: { status: existing[0].status },
      updatedValue: { status, reason: reason || null },
      ipAddress: req.ip,
    });

    res.json({ message: `User status changed to ${status}` });
  } catch (err) {
    console.error("updateUserStatus error:", err);
    res.status(500).json({ message: "Failed to update user status.", detail: err.message });
  }
};

// DELETE /api/admin/users/:id (with safeguards)
const deleteUserSafely = async (req, res) => {
  try {
    const userId = Number(req.params.id);
    if (userId === req.user.id) {
      return res.status(400).json({ message: "Safeguard: You cannot delete your own account." });
    }
    const [existing] = await pool.query("SELECT id, name, email, role FROM users WHERE id = ?", [userId]);
    if (!existing.length) return res.status(404).json({ message: "User not found" });

    await pool.query("DELETE FROM users WHERE id = ?", [userId]);

    await recordAdminAudit({
      adminId: req.user.id,
      adminEmail: req.user.email,
      action: "USER_DELETED",
      entityType: "user",
      entityId: userId,
      previousValue: existing[0],
      ipAddress: req.ip,
    });

    res.json({ message: "User deleted successfully" });
  } catch (err) {
    console.error("deleteUserSafely error:", err);
    res.status(500).json({ message: "Failed to delete user.", detail: err.message });
  }
};

// GET /api/admin/employees
const listEmployees = async (req, res) => {
  try {
    const { city, search } = req.query;
    const { page, limit, offset } = parsePagination(req.query);
    const conditions = ["u.role = 'employee'"];
    const params = [];

    if (city && city !== "all") {
      conditions.push("u.city = ?");
      params.push(city);
    }
    if (search) {
      conditions.push("(u.name ILIKE ? OR u.email ILIKE ? OR COALESCE(u.phone, '') ILIKE ?)");
      const like = `%${search}%`;
      params.push(like, like, like);
    }

    const where = `WHERE ${conditions.join(" AND ")}`;
    const [[{ total }]] = await pool.query(`SELECT COUNT(*) AS total FROM users u ${where}`, params);

    const [rows] = await pool.query(
      `SELECT u.id, u.name, u.email, u.phone, u.city, u.bio,
              COALESCE(u.status, 'active') AS status,
              COALESCE(u.cnic_verified, 'pending') AS cnic_verified,
              u.created_at,
              COUNT(DISTINCT b.id) AS total_bookings,
              COALESCE(ROUND(AVG(f.rating), 2), 0) AS avg_rating,
              STRING_AGG(DISTINCT s.name, ', ') AS specializations
       FROM users u
       LEFT JOIN employee_services es ON es.user_id = u.id
       LEFT JOIN services s ON s.id = es.service_id
       LEFT JOIN bookings b ON b.employee_id = u.id
       LEFT JOIN feedback f ON f.employee_id = u.id
       ${where}
       GROUP BY u.id
       ORDER BY u.created_at DESC
       LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );

    res.json({ data: rows, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) || 1 } });
  } catch (err) {
    console.error("listEmployees error:", err);
    res.status(500).json({ message: "Failed to fetch employees.", detail: err.message });
  }
};

// GET /api/admin/employers
const listEmployers = async (req, res) => {
  try {
    const { city, search } = req.query;
    const { page, limit, offset } = parsePagination(req.query);
    const conditions = ["u.role = 'employer'"];
    const params = [];

    if (city && city !== "all") {
      conditions.push("u.city = ?");
      params.push(city);
    }
    if (search) {
      conditions.push("(u.name ILIKE ? OR u.email ILIKE ? OR COALESCE(u.phone, '') ILIKE ?)");
      const like = `%${search}%`;
      params.push(like, like, like);
    }

    const where = `WHERE ${conditions.join(" AND ")}`;
    const [[{ total }]] = await pool.query(`SELECT COUNT(*) AS total FROM users u ${where}`, params);

    const [rows] = await pool.query(
      `SELECT u.id, u.name, u.email, u.phone, u.city,
              COALESCE(u.status, 'active') AS status,
              u.created_at,
              COUNT(DISTINCT b.id) AS total_bookings,
              SUM(CASE WHEN b.status = 'confirmed' THEN 1 ELSE 0 END) AS active_employees
       FROM users u
       LEFT JOIN bookings b ON b.employer_id = u.id
       ${where}
       GROUP BY u.id
       ORDER BY u.created_at DESC
       LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );

    res.json({ data: rows, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) || 1 } });
  } catch (err) {
    console.error("listEmployers error:", err);
    res.status(500).json({ message: "Failed to fetch employers.", detail: err.message });
  }
};

module.exports = {
  listUsers,
  getUserProfile,
  createUserByAdmin,
  updateUserByAdmin,
  updateUserStatus,
  deleteUserSafely,
  listEmployees,
  listEmployers,
};
