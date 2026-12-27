// backend/routes/bookingsRoutes.js
const express = require("express");
const router = express.Router();
const pool = require("../config/db");
const authMiddleware = require("../middleware/verifyToken");
const sendNotification = require("../utils/sendNotification");

// POST /api/bookings
// body: { job_id, employee_id }
// Only authenticated employers can create a booking for a job
router.post("/", authMiddleware, async (req, res) => {
  try {
    // ensure role
    if (req.user.role !== "employer") {
      return res.status(403).json({ message: "Only employers can create bookings" });
    }

    const { job_id, employee_id } = req.body;
    const employer_id = req.user.id;

    if (!job_id || !employee_id) {
      return res.status(400).json({ message: "job_id and employee_id are required" });
    }

    // check job exists and is open
    const [jobRows] = await pool.query("SELECT * FROM jobs WHERE id = ? AND status = 'open'", [job_id]);
    if (jobRows.length === 0) {
      return res.status(400).json({ message: "Job not found or not open for booking" });
    }

    // optional: verify the employee exists and is role = 'employee'
    const [empRows] = await pool.query("SELECT id, name FROM users WHERE id = ? AND role = 'employee'", [employee_id]);
    if (empRows.length === 0) {
      return res.status(400).json({ message: "Employee not found or not an employee" });
    }

    // create booking (status 'confirmed' as we discussed)
    const [ins] = await pool.query(
      "INSERT INTO bookings (job_id, employee_id, employer_id, status) VALUES (?, ?, ?, 'confirmed')",
      [job_id, employee_id, employer_id]
    );

    const bookingId = ins.insertId;

    // close the job (mark filled)
    await pool.query("UPDATE jobs SET status = 'closed' WHERE id = ?", [job_id]);

    // send notifications (fire-and-forget but await insertion so it's persisted)
    try {
      await sendNotification(employee_id, `🎉 You have been booked for job #${job_id} (Booking ID: ${bookingId}) by employer ID ${employer_id}.`);
    } catch (nErr) {
      console.warn("Notification to employee failed:", nErr.message);
    }

    try {
      await sendNotification(employer_id, `✅ Booking created successfully (Booking ID: ${bookingId}) for job #${job_id}.`);
    } catch (nErr) {
      console.warn("Notification to employer failed:", nErr.message);
    }

    return res.status(201).json({
      message: "Booking created successfully",
      bookingId,
    });
  } catch (err) {
    console.error("Create booking error:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

// GET bookings for an employer
router.get("/employer/:id", authMiddleware, async (req, res) => {
  try {
    const employerId = req.params.id;

    // If requester is an employer, allow only own data unless admin
    if (req.user.role === "employer" && req.user.id !== Number(employerId)) {
      return res.status(403).json({ message: "You can only view your own bookings" });
    }

    const [rows] = await pool.query(
      `SELECT b.id, j.description, u.name AS employee, s.name AS service, b.status, b.created_at
       FROM bookings b
       JOIN jobs j ON b.job_id = j.id
       JOIN users u ON b.employee_id = u.id
       JOIN services s ON j.service_id = s.id
       WHERE b.employer_id = ?`,
      [employerId]
    );
    res.json(rows);
  } catch (err) {
    console.error("Fetch employer bookings error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET bookings for an employee
router.get("/employee/:id", authMiddleware, async (req, res) => {
  try {
    const employeeId = req.params.id;

    // If requester is an employee, allow only own data unless admin
    if (req.user.role === "employee" && req.user.id !== Number(employeeId)) {
      return res.status(403).json({ message: "You can only view your own bookings" });
    }

    const [rows] = await pool.query(
      `SELECT b.id, j.description, em.name AS employer, s.name AS service, b.status, b.created_at
       FROM bookings b
       JOIN jobs j ON b.job_id = j.id
       JOIN users em ON b.employer_id = em.id
       JOIN services s ON j.service_id = s.id
       WHERE b.employee_id = ?`,
      [employeeId]
    );
    res.json(rows);
  } catch (err) {
    console.error("Fetch employee bookings error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
