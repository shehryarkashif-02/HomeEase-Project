// backend/routes/waitingRoutes.js
const express = require("express");
const router = express.Router();
const pool = require("../config/db");

// POST /api/waiting-list
// body: { user_id, role, service_id, city }
router.post("/", async (req, res) => {
  try {
    const { user_id, role, service_id, city } = req.body;
    if (!user_id || !role || !service_id || !city) {
      return res.status(400).json({ message: "user_id, role, service_id, and city are required" });
    }

    await pool.query(
      "INSERT INTO waiting_list (user_id, role, service_id, city) VALUES (?, ?, ?, ?)",
      [user_id, role, service_id, city]
    );

    res.status(201).json({ message: "Request saved to waiting list" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/waiting-list/:userId
router.get("/:userId", async (req, res) => {
  try {
    const userId = req.params.userId;
    const [rows] = await pool.query(
      `SELECT wl.id, wl.role, s.name AS service, wl.city, wl.created_at
       FROM waiting_list wl
       JOIN services s ON wl.service_id = s.id
       WHERE wl.user_id = ?`,
      [userId]
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE /api/waiting-list/:id
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const [r] = await pool.query("DELETE FROM waiting_list WHERE id = ?", [id]);
    if (r.affectedRows === 0) return res.status(404).json({ message: "Request not found" });
    res.json({ message: "Waiting request removed" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
