// routes/attendanceRoutes.js
const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/verifyToken");
const adminMiddleware = require("../middleware/adminMiddleware");
const pool = require("../config/db");

// ============================
// Mark Attendance (Employee only)
// ============================
router.post("/mark", authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== "employee") {
      return res.status(403).json({ message: "Only employees can mark attendance" });
    }

    const { status, latitude, longitude } = req.body;

    if (!["present", "absent", "leave"].includes(status)) {
      return res.status(400).json({ message: "Invalid status. Use present/absent/leave." });
    }

    if (!latitude || !longitude) {
      return res.status(400).json({ message: "Location (latitude & longitude) is required" });
    }

    const [existing] = await pool.query(
      `SELECT id FROM attendance WHERE user_id = ? AND DATE(created_at) = CURDATE()`,
      [req.user.id]
    );

    if (existing.length > 0) {
      return res.status(400).json({ message: "Attendance already marked for today." });
    }

    await pool.query(
      `INSERT INTO attendance (user_id, status, latitude, longitude) VALUES (?, ?, ?, ?)`,
      [req.user.id, status, latitude, longitude]
    );

    res.json({ message: `Attendance marked as ${status}`, location: { latitude, longitude } });
  } catch (err) {
    console.error("Mark attendance error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ============================
// Employee: View My Attendance
// ============================
router.get("/me", authMiddleware, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT id, status, latitude, longitude, created_at 
       FROM attendance WHERE user_id = ? ORDER BY created_at DESC`,
      [req.user.id]
    );
    res.json(rows);
  } catch (err) {
    console.error("Fetch my attendance error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ============================
// Employee: Monthly Summary
// ============================
router.get("/me/summary", authMiddleware, async (req, res) => {
  try {
    const month = req.query.month ? parseInt(req.query.month, 10) : new Date().getMonth() + 1;
    const year = req.query.year ? parseInt(req.query.year, 10) : new Date().getFullYear();

    const [rows] = await pool.query(
      `SELECT 
         COALESCE(SUM(CASE WHEN status = 'present' THEN 1 ELSE 0 END), 0) AS present_days,
         COALESCE(SUM(CASE WHEN status = 'absent' THEN 1 ELSE 0 END), 0) AS absent_days,
         COALESCE(SUM(CASE WHEN status = 'leave' THEN 1 ELSE 0 END), 0) AS leave_days,
         COUNT(*) AS total_records
       FROM attendance
       WHERE user_id = ? AND MONTH(created_at) = ? AND YEAR(created_at) = ?`,
      [req.user.id, month, year]
    );

    res.json(rows[0]);
  } catch (err) {
    console.error("Monthly summary error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ============================
// Employer/Admin: View Employee Attendance
// ============================
router.get("/employee/:id", authMiddleware, async (req, res) => {
  try {
    if (!["employer", "admin"].includes(req.user.role)) {
      return res.status(403).json({ message: "Only employers/admins can view this" });
    }

    const employeeId = req.params.id;

    if (req.user.role === "employer") {
      const [check] = await pool.query(
        `SELECT id FROM jobs WHERE employer_id = ? 
         AND id IN (SELECT job_id FROM bookings WHERE employee_id = ?)`,
        [req.user.id, employeeId]
      );

      if (check.length === 0) {
        return res.status(403).json({ message: "You can only view attendance of your employees" });
      }
    }

    const [rows] = await pool.query(
      `SELECT id, status, latitude, longitude, created_at 
       FROM attendance WHERE user_id = ? ORDER BY created_at DESC`,
      [employeeId]
    );

    res.json(rows);
  } catch (err) {
    console.error("Fetch employee attendance error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ============================
// Employer/Admin: Attendance Overview
// ============================
router.get("/overview", authMiddleware, async (req, res) => {
  try {
    if (!["employer", "admin"].includes(req.user.role)) {
      return res.status(403).json({ message: "Only employers/admins can view this" });
    }

    const month = req.query.month ? parseInt(req.query.month, 10) : null;
    const year = req.query.year ? parseInt(req.query.year, 10) : null;

    let dateFilter = "";
    const params = [];

    if (month && year) {
      dateFilter = "AND MONTH(a.created_at) = ? AND YEAR(a.created_at) = ?";
      params.push(month, year);
    }

    let query = "";
    if (req.user.role === "employer") {
      query = `
        SELECT u.id AS employee_id, u.name,
          COALESCE(SUM(CASE WHEN a.status = 'present' THEN 1 ELSE 0 END), 0) AS present_days,
          COALESCE(SUM(CASE WHEN a.status = 'absent' THEN 1 ELSE 0 END), 0) AS absent_days,
          COALESCE(SUM(CASE WHEN a.status = 'leave' THEN 1 ELSE 0 END), 0) AS leave_days
        FROM users u
        LEFT JOIN attendance a ON u.id = a.user_id ${dateFilter}
        WHERE u.id IN (
          SELECT DISTINCT b.employee_id
          FROM bookings b
          JOIN jobs j ON b.job_id = j.id
          WHERE j.employer_id = ?
        )
        GROUP BY u.id, u.name
        ORDER BY u.name
      `;
      params.push(req.user.id);
    } else {
      query = `
        SELECT u.id AS employee_id, u.name,
          COALESCE(SUM(CASE WHEN a.status = 'present' THEN 1 ELSE 0 END), 0) AS present_days,
          COALESCE(SUM(CASE WHEN a.status = 'absent' THEN 1 ELSE 0 END), 0) AS absent_days,
          COALESCE(SUM(CASE WHEN a.status = 'leave' THEN 1 ELSE 0 END), 0) AS leave_days
        FROM users u
        LEFT JOIN attendance a ON u.id = a.user_id ${dateFilter}
        WHERE u.role = 'employee'
        GROUP BY u.id, u.name
        ORDER BY u.name
      `;
    }

    const [rows] = await pool.query(query, params);
    res.json(rows);
  } catch (err) {
    console.error("Attendance overview error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ============================
// Admin: View All Attendance
// ============================
router.get("/all", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT a.id, a.user_id, u.name, u.role, a.status, a.latitude, a.longitude, a.created_at
       FROM attendance a
       JOIN users u ON a.user_id = u.id
       ORDER BY a.created_at DESC`
    );

    res.json(rows);
  } catch (err) {
    console.error("Fetch all attendance error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ============================
// Admin: Update Attendance
// ============================
router.put("/admin/:id", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const attendanceId = req.params.id;
    const { status, latitude, longitude } = req.body;

    if (status && !["present", "absent", "leave"].includes(status)) {
      return res.status(400).json({ message: "Invalid status. Use present/absent/leave." });
    }

    const [result] = await pool.query(
      `UPDATE attendance
       SET status = COALESCE(?, status),
           latitude = COALESCE(?, latitude),
           longitude = COALESCE(?, longitude)
       WHERE id = ?`,
      [status || null, latitude || null, longitude || null, attendanceId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Attendance record not found" });
    }

    res.json({ message: "Attendance record updated successfully" });
  } catch (err) {
    console.error("Admin update attendance error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ============================
// Admin: Delete Attendance
// ============================
router.delete("/admin/:id", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const attendanceId = req.params.id;

    const [result] = await pool.query(`DELETE FROM attendance WHERE id = ?`, [attendanceId]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Attendance record not found" });
    }

    res.json({ message: "Attendance record deleted successfully" });
  } catch (err) {
    console.error("Admin delete attendance error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
