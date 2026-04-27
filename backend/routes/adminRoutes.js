const express = require("express");
const pool = require("../config/db");
const router = express.Router();
const authMiddleware = require("../middleware/auth");
const adminMiddleware = require("../middleware/adminMiddleware");

// Controller methods
const { getTopEmployeesOfMonth, declareEmployeeOfTheMonth } = require('../controllers/admincontroller');

// ============================
// User Management
// ============================
router.get("/users", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT id, name, email, role, city, created_at FROM users");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.delete("/users/:id", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const userId = req.params.id;
    const [r] = await pool.query("DELETE FROM users WHERE id = ?", [userId]);
    if (r.affectedRows === 0) return res.status(404).json({ message: "User not found" });
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ============================
// Jobs Management
// ============================
router.get("/jobs", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT j.id, j.description, j.city, j.status, u.name AS employer, s.name AS service
       FROM jobs j
       JOIN users u ON j.employer_id = u.id
       JOIN services s ON j.service_id = s.id
       ORDER BY j.created_at DESC`
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ============================
// Employee of the Month
// ============================
router.get('/top-employees', authMiddleware, adminMiddleware, getTopEmployeesOfMonth);

router.post('/declare-employee-of-the-month', authMiddleware, adminMiddleware, declareEmployeeOfTheMonth);

// ============================
// Document Management
// ============================
router.get("/documents", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const status = req.query.status; // optional filter
    let query = `
      SELECT d.id, d.user_id, u.name, u.role, d.doc_type, d.doc_number, d.doc_image, d.status, d.uploaded_at
      FROM user_documents d
      JOIN users u ON d.user_id = u.id
    `;
    const params = [];

    if (status) {
      query += " WHERE d.status = ?";
      params.push(status);
    }

    query += " ORDER BY d.uploaded_at DESC";

    const [rows] = await pool.query(query, params);
    res.json(rows);
  } catch (err) {
    console.error("Fetch documents error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// POST verify or reject a document (with audit + notifications)
router.post("/documents/:id/verify", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const docId = req.params.id;
    const { action, notes } = req.body;

    if (!["verify", "reject"].includes(action)) {
      return res.status(400).json({ message: "Invalid action (use verify/reject)" });
    }

    const status = action === "verify" ? "verified" : "rejected";

    // Update status in user_documents
    const [result] = await pool.query(
      `UPDATE user_documents SET status = ? WHERE id = ?`,
      [status, docId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Document not found" });
    }

    // Insert into audit log
    await pool.query(
      `INSERT INTO document_audit (document_id, admin_id, action, notes) 
       VALUES (?, ?, ?, ?)`,
      [docId, req.user.id, status, notes || null]
    );

    // Fetch document details
    const [docRows] = await pool.query(
      `SELECT user_id, doc_type FROM user_documents WHERE id = ?`,
      [docId]
    );
    if (docRows.length) {
      const docOwnerId = docRows[0].user_id;
      const docType = docRows[0].doc_type;

      // Insert notification for user
      await pool.query("INSERT INTO notifications (user_id, message) VALUES (?, ?)", [
        docOwnerId,
        status === "verified"
          ? `Your ${docType} has been verified by admin.`
          : `Your ${docType} verification was rejected. Notes: ${notes || "No reason provided"}.`
      ]);

      // If CNIC verified, update user table
      if (docType === "cnic" && status === "verified") {
        await pool.query(
          `UPDATE users 
           SET cnic_verified = 'verified', cnic_verified_at = NOW(), cnic_verifier_id = ? 
           WHERE id = ?`,
          [req.user.id, docOwnerId]
        );
      }
    }

    res.json({ message: `Document ${status}`, notes });
  } catch (err) {
    console.error("Verify doc error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ============================
// Reports / Analytics
// ============================
router.get("/reports/top-service", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT s.name AS service, COUNT(b.id) AS bookings
       FROM bookings b
       JOIN jobs j ON b.job_id = j.id
       JOIN services s ON j.service_id = s.id
       GROUP BY s.id
       ORDER BY bookings DESC
       LIMIT 1`
    );
    res.json(rows[0] || { message: "No data" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/reports/top-employees", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT u.name, COUNT(b.id) AS total_bookings
       FROM bookings b
       JOIN users u ON b.employee_id = u.id
       WHERE u.role = 'employee'
       GROUP BY u.id
       ORDER BY total_bookings DESC
       LIMIT 5`
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/reports/revenue", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT SUM(amount) AS total_revenue
       FROM payments
       WHERE status = 'completed'`
    );
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/reports/users-count", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT role, COUNT(*) AS count
       FROM users
       GROUP BY role`
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
