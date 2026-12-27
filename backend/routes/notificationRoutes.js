// backend/routes/notificationRoutes.js
const express = require("express");
const router = express.Router();
const pool = require("../config/db");
const authMiddleware = require("../middleware/verifyToken");

// =============================
// Get Logged-in User Notifications
// =============================
router.get("/", authMiddleware, async (req, res) => {
  try {
    const [data] = await pool.query(
      `SELECT id, title, message, type, is_read, created_at
       FROM notifications
       WHERE user_id = ?
       ORDER BY created_at DESC`,
      [req.user.id]
    );

    res.json(data);
  } catch (err) {
    console.error("Fetch notifications error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// =============================
// Mark Single Notification as Read
// =============================
router.put("/:id/read", authMiddleware, async (req, res) => {
  try {
    const notificationId = req.params.id;

    const [result] = await pool.query(
      `UPDATE notifications
       SET is_read = TRUE
       WHERE id = ? AND user_id = ?`,
      [notificationId, req.user.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Notification not found" });
    }

    res.json({ message: "Notification marked as read" });
  } catch (err) {
    console.error("Read notification error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// =============================
// Mark ALL Notifications as Read
// =============================
router.put("/read-all", authMiddleware, async (req, res) => {
  try {
    await pool.query(
      `UPDATE notifications SET is_read = TRUE WHERE user_id = ?`,
      [req.user.id]
    );

    res.json({ message: "All notifications marked as read" });
  } catch (err) {
    console.error("Mark all read error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
