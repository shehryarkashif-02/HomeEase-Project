// backend/routes/userRoutes.js
const express = require("express");
const bcrypt = require("bcryptjs");
const router = express.Router();
const { registerUser, loginUser, updateProfile, approveRejectCNIC } = require("../controllers/usercontroller");
const authMiddleware = require("../middleware/verifyToken");
const adminMiddleware = require("../middleware/adminMiddleware");
const pool = require("../config/db");

// ============================
// Authentication Routes
// ============================
router.post("/register", registerUser);  // Register user (sign-up)
router.post("/login", loginUser);  // Login user

// ============================
// Profile Routes
// ============================

// Get current user's profile (CNIC masked if not admin)
router.get("/me", authMiddleware, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT id, name, email, role, employment_type, phone, city, address, cnic,
              cnic_verified, cnic_verified_at, cnic_verifier_id,
              profile_pic, created_at 
       FROM users WHERE id = ?`,
      [req.user.id]
    );

    if (!rows[0]) return res.status(404).json({ message: "User not found" });
    let user = rows[0];

    // Mask CNIC if not admin
    if (req.user.role !== "admin") {
      if (user.cnic) {
        user.cnic = user.cnic.replace(/^(.{5})/, "xxxxx");
      }
    }

    res.json(user);
  } catch (err) {
    console.error("Get profile error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Admin-only: Get any user’s full profile (includes docs, no masking)
router.get("/admin/users/:id", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const userId = req.params.id;
    const [rows] = await pool.query(
      `SELECT id, name, email, role, employment_type, phone, city, address, cnic,
              cnic_verified, cnic_verified_at, cnic_verifier_id,
              profile_pic, bio, created_at 
       FROM users WHERE id = ?`,
      [userId]
    );

    if (!rows[0]) return res.status(404).json({ message: "User not found" });

    // Fetch user documents
    const [docs] = await pool.query(
      `SELECT id, doc_type, doc_number, doc_image, status, uploaded_at 
       FROM user_documents WHERE user_id = ? ORDER BY uploaded_at DESC`,
      [userId]
    );

    res.json({ ...rows[0], documents: docs });
  } catch (err) {
    console.error("Admin fetch user error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Admin-only: Approve or Reject CNIC
router.put("/admin/users/:id/cnic-status", authMiddleware, adminMiddleware, approveRejectCNIC);

// ============================
// Update Profile & Password
// ============================

// Update profile (users can update employment_type too)
router.put("/me", authMiddleware, updateProfile);

// Update password
router.put("/me/password", authMiddleware, async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;

    const [rows] = await pool.query("SELECT password FROM users WHERE id = ?", [req.user.id]);
    if (!rows[0]) return res.status(404).json({ message: "User not found" });

    const validPass = await bcrypt.compare(oldPassword, rows[0].password);
    if (!validPass) return res.status(400).json({ message: "Old password is incorrect" });

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await pool.query("UPDATE users SET password = ? WHERE id = ?", [hashedPassword, req.user.id]);

    res.json({ message: "Password updated successfully" });
  } catch (err) {
    console.error("Update password error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
