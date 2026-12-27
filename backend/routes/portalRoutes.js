// backend/routes/portalRoutes.js
// Authenticated Employer & Employee Portal APIs backed by PostgreSQL
const express = require("express");
const router = express.Router();
const pool = require("../config/db");
const verifyToken = require("../middleware/verifyToken");
const upload = require("../middleware/uploadDocs");
const sendNotification = require("../utils/sendNotification");

router.use(verifyToken);

// ============================================================
// SHARED: List Verified Available Employees (for Employer Hiring)
// ============================================================
router.get("/providers", async (req, res) => {
  try {
    const { city, search } = req.query;
    const conditions = ["u.role = 'employee'", "COALESCE(u.status, 'active') = 'active'"];
    const params = [];

    if (city && city !== "All") {
      conditions.push("u.city = ?");
      params.push(city);
    }
    if (search) {
      conditions.push("(u.name ILIKE ? OR COALESCE(u.bio, '') ILIKE ? OR u.city ILIKE ?)");
      const like = `%${search}%`;
      params.push(like, like, like);
    }

    const where = `WHERE ${conditions.join(" AND ")}`;
    const [rows] = await pool.query(
      `SELECT u.id, u.name, u.email, u.phone, u.city, u.bio,
              COALESCE(u.cnic_verified, 'pending') AS cnic_verified,
              COALESCE(ROUND(AVG(f.rating), 1), 5.0) AS rating,
              COUNT(DISTINCT f.id) AS reviews_count,
              COALESCE(STRING_AGG(DISTINCT s.name, ', '), 'General Home Staff') AS service,
              COALESCE(MIN(s.hourly_rate), 1500) AS hourly_rate
       FROM users u
       LEFT JOIN employee_services es ON es.user_id = u.id
       LEFT JOIN services s ON s.id = es.service_id
       LEFT JOIN feedback f ON f.employee_id = u.id
       ${where}
       GROUP BY u.id
       ORDER BY u.created_at DESC`,
      params
    );

    const [services] = await pool.query("SELECT id, name, category, hourly_rate, monthly_rate FROM services WHERE is_active = TRUE ORDER BY id ASC");
    res.json({ data: rows, services });
  } catch (err) {
    console.error("portal/providers error:", err);
    res.status(500).json({ message: "Failed to load providers.", detail: err.message });
  }
});

// ============================================================
// EMPLOYER PORTAL ENDPOINTS
// ============================================================
router.get("/employer/overview", async (req, res) => {
  try {
    const employerId = req.user.id;
    const [[bookingStats]] = await pool.query(
      `SELECT
        COUNT(*) AS total_bookings,
        SUM(CASE WHEN status = 'confirmed' THEN 1 ELSE 0 END) AS active_hires,
        SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) AS completed_hires,
        SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) AS pending_hires
       FROM bookings WHERE employer_id = ?`,
      [employerId]
    );

    const [[paymentStats]] = await pool.query(
      `SELECT
        COALESCE(SUM(CASE WHEN status = 'completed' THEN amount ELSE 0 END), 0) AS total_spent,
        COALESCE(SUM(CASE WHEN status IN ('pending', 'overdue') THEN amount ELSE 0 END), 0) AS pending_dues
       FROM payments WHERE payer_id = ?`,
      [employerId]
    );

    const [recentBookings] = await pool.query(
      `SELECT b.id, b.status, b.created_at, u.name AS employee_name, u.phone AS employee_phone,
              u.city, COALESCE(s.name, 'Home Service') AS service_name, j.description
       FROM bookings b
       JOIN users u ON b.employee_id = u.id
       LEFT JOIN jobs j ON b.job_id = j.id
       LEFT JOIN services s ON j.service_id = s.id
       WHERE b.employer_id = ?
       ORDER BY b.created_at DESC
       LIMIT 6`,
      [employerId]
    );

    res.json({
      stats: {
        activeHires: Number(bookingStats?.active_hires || 0),
        totalBookings: Number(bookingStats?.total_bookings || 0),
        completedHires: Number(bookingStats?.completed_hires || 0),
        pendingHires: Number(bookingStats?.pending_hires || 0),
        totalSpent: Number(paymentStats?.total_spent || 0),
        pendingDues: Number(paymentStats?.pending_dues || 0),
      },
      recentBookings,
    });
  } catch (err) {
    console.error("employer/overview error:", err);
    res.status(500).json({ message: "Failed to load employer overview.", detail: err.message });
  }
});

router.post("/employer/hire", async (req, res) => {
  try {
    const employerId = req.user.id;
    const { employeeId, serviceId, city, description, salary, startDate, endDate } = req.body;
    if (!employeeId) return res.status(400).json({ message: "employeeId is required." });

    const [empRows] = await pool.query("SELECT id, name, city FROM users WHERE id = ? AND role = 'employee'", [employeeId]);
    if (!empRows.length) return res.status(404).json({ message: "Employee not found." });

    const [svcRows] = serviceId
      ? await pool.query("SELECT id, name, monthly_rate FROM services WHERE id = ?", [serviceId])
      : await pool.query("SELECT id, name, monthly_rate FROM services ORDER BY id ASC LIMIT 1");

    const svc = svcRows[0] || { id: 1, name: "Home Service", monthly_rate: 25000 };
    const finalSalary = Number(salary) || Number(svc.monthly_rate) || 25000;
    const finalCity = city || empRows[0].city || "Islamabad";

    // 1. Create Job
    const [jobRes] = await pool.query(
      `INSERT INTO jobs (employer_id, service_id, city, description, status) VALUES (?, ?, ?, ?, 'closed')`,
      [employerId, svc.id, finalCity, description || `Hire ${empRows[0].name} for ${svc.name}`]
    );

    // 2. Create Booking
    const [bookingRes] = await pool.query(
      `INSERT INTO bookings (job_id, employee_id, employer_id, status) VALUES (?, ?, ?, 'confirmed')`,
      [jobRes.insertId, employeeId, employerId]
    );

    // 3. Create Contract
    const start = startDate || new Date().toISOString().slice(0, 10);
    const endObj = new Date(start);
    endObj.setDate(endObj.getDate() + 30);
    const end = endDate || endObj.toISOString().slice(0, 10);

    await pool.query(
      `INSERT INTO contracts (employer_id, employee_id, employer_name, employee_name, service, salary, job_type, location, start_date, end_date, status)
       VALUES (?, ?, ?, ?, ?, ?, 'Full-Time Monthly', ?, ?, ?, 'active')`,
      [employerId, employeeId, req.user.name || "Employer", empRows[0].name, svc.name, finalSalary, finalCity, start, end]
    );

    // 4. Create initial pending Payment invoice (5% fee split 2.5%/2.5%)
    const adminFee = Number((finalSalary * 0.05).toFixed(2));
    await pool.query(
      `INSERT INTO payments (booking_id, payer_id, payee_id, amount, admin_fee_total, employer_fee, employee_fee, method, status, payment_type)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'bank_transfer', 'pending', 'monthly')`,
      [bookingRes.insertId, employerId, employeeId, finalSalary, adminFee, adminFee / 2, adminFee / 2]
    );

    await sendNotification(employeeId, `You have been hired by ${req.user.name || "an employer"} for ${svc.name} (Booking #${bookingRes.insertId}).`).catch(() => {});

    res.status(201).json({ message: `Successfully hired ${empRows[0].name}!`, bookingId: bookingRes.insertId });
  } catch (err) {
    console.error("employer/hire error:", err);
    res.status(500).json({ message: "Failed to complete hire.", detail: err.message });
  }
});

router.get("/employer/bookings", async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT b.id, b.status, b.created_at, u.name AS employee_name, u.phone AS employee_phone, u.city,
              COALESCE(s.name, 'Home Service') AS service_name, j.description
       FROM bookings b
       JOIN users u ON b.employee_id = u.id
       LEFT JOIN jobs j ON b.job_id = j.id
       LEFT JOIN services s ON j.service_id = s.id
       WHERE b.employer_id = ?
       ORDER BY b.created_at DESC`,
      [req.user.id]
    );
    res.json({ data: rows });
  } catch (err) {
    res.status(500).json({ message: "Failed to load bookings.", detail: err.message });
  }
});

router.get("/employer/attendance", async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT a.id, a.user_id, u.name AS employee_name, a.status, a.check_in, a.check_out, a.notes, a.created_at
       FROM attendance a
       JOIN users u ON a.user_id = u.id
       WHERE a.user_id IN (SELECT DISTINCT employee_id FROM bookings WHERE employer_id = ?)
       ORDER BY a.created_at DESC
       LIMIT 100`,
      [req.user.id]
    );
    res.json({ data: rows });
  } catch (err) {
    res.status(500).json({ message: "Failed to load staff attendance.", detail: err.message });
  }
});

router.get("/employer/payments", async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT p.id, p.amount, p.admin_fee_total, p.method, p.status, p.payment_type, p.reference_no, p.paid_at, p.created_at,
              u.name AS employee_name
       FROM payments p
       LEFT JOIN users u ON p.payee_id = u.id
       WHERE p.payer_id = ?
       ORDER BY p.created_at DESC`,
      [req.user.id]
    );
    res.json({ data: rows });
  } catch (err) {
    res.status(500).json({ message: "Failed to load payments.", detail: err.message });
  }
});

// ============================================================
// EMPLOYEE PORTAL ENDPOINTS
// ============================================================
router.get("/employee/overview", async (req, res) => {
  try {
    const empId = req.user.id;
    const [[jobStats]] = await pool.query(
      `SELECT
        COUNT(*) AS total_jobs,
        SUM(CASE WHEN status = 'confirmed' THEN 1 ELSE 0 END) AS active_jobs,
        SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) AS completed_jobs
       FROM bookings WHERE employee_id = ?`,
      [empId]
    );

    const [[attStats]] = await pool.query(
      `SELECT
        COUNT(*) AS total_days,
        SUM(CASE WHEN status = 'present' THEN 1 ELSE 0 END) AS present_days
       FROM attendance WHERE user_id = ?`,
      [empId]
    );

    const [[payStats]] = await pool.query(
      `SELECT
        COALESCE(SUM(CASE WHEN status = 'completed' THEN amount ELSE 0 END), 0) AS total_earned,
        COALESCE(SUM(CASE WHEN status = 'pending' THEN amount ELSE 0 END), 0) AS pending_earnings
       FROM payments WHERE payee_id = ?`,
      [empId]
    );

    const [[ratingStats]] = await pool.query(
      `SELECT COALESCE(ROUND(AVG(rating), 1), 0) AS avg_rating, COUNT(*) AS review_count
       FROM feedback WHERE employee_id = ?`,
      [empId]
    );

    const [[docStats]] = await pool.query(
      `SELECT COALESCE(cnic_verified, 'pending') AS cnic_verified FROM users WHERE id = ?`,
      [empId]
    );

    res.json({
      stats: {
        activeJobs: Number(jobStats?.active_jobs || 0),
        totalJobs: Number(jobStats?.total_jobs || 0),
        presentDays: Number(attStats?.present_days || 0),
        totalAttendance: Number(attStats?.total_days || 0),
        totalEarned: Number(payStats?.total_earned || 0),
        pendingEarnings: Number(payStats?.pending_earnings || 0),
        avgRating: Number(ratingStats?.avg_rating || 0),
        reviewCount: Number(ratingStats?.review_count || 0),
        cnicVerified: docStats?.cnic_verified || "pending",
      },
    });
  } catch (err) {
    console.error("employee/overview error:", err);
    res.status(500).json({ message: "Failed to load employee overview.", detail: err.message });
  }
});

router.get("/employee/jobs", async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT b.id, b.status, b.created_at, u.name AS employer_name, u.phone AS employer_phone, u.city,
              COALESCE(s.name, 'Home Service') AS service_name, j.description
       FROM bookings b
       JOIN users u ON b.employer_id = u.id
       LEFT JOIN jobs j ON b.job_id = j.id
       LEFT JOIN services s ON j.service_id = s.id
       WHERE b.employee_id = ?
       ORDER BY b.created_at DESC`,
      [req.user.id]
    );
    res.json({ data: rows });
  } catch (err) {
    res.status(500).json({ message: "Failed to load assigned jobs.", detail: err.message });
  }
});

router.get("/employee/attendance", async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT id, status, check_in, check_out, latitude, longitude, notes, created_at
       FROM attendance WHERE user_id = ?
       ORDER BY created_at DESC LIMIT 60`,
      [req.user.id]
    );
    res.json({ data: rows });
  } catch (err) {
    res.status(500).json({ message: "Failed to load attendance history.", detail: err.message });
  }
});

router.post("/employee/attendance", async (req, res) => {
  try {
    const { status = "present", notes, latitude, longitude } = req.body;
    const [existing] = await pool.query(
      `SELECT id FROM attendance WHERE user_id = ? AND created_at::date = CURRENT_DATE`,
      [req.user.id]
    );
    if (existing.length > 0) {
      return res.status(409).json({ message: "Attendance is already marked for today." });
    }
    const nowTime = new Date().toTimeString().slice(0, 8);
    const [ins] = await pool.query(
      `INSERT INTO attendance (user_id, status, check_in, latitude, longitude, notes)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [req.user.id, status, nowTime, latitude || 33.6844, longitude || 73.0479, notes || null]
    );
    res.status(201).json({ message: `Attendance marked as ${status}`, id: ins.insertId });
  } catch (err) {
    console.error("employee/attendance POST error:", err);
    res.status(500).json({ message: "Failed to mark attendance.", detail: err.message });
  }
});

router.get("/employee/leaves", async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT id, start_date, end_date, reason, status, review_notes, created_at
       FROM leave_requests WHERE user_id = ?
       ORDER BY created_at DESC`,
      [req.user.id]
    );
    res.json({ data: rows });
  } catch (err) {
    res.status(500).json({ message: "Failed to load leave requests.", detail: err.message });
  }
});

router.post("/employee/leaves", async (req, res) => {
  try {
    const { start_date, end_date, reason } = req.body;
    if (!start_date || !end_date || !reason) {
      return res.status(400).json({ message: "Start date, end date, and reason are required." });
    }
    const [ins] = await pool.query(
      `INSERT INTO leave_requests (user_id, start_date, end_date, reason, status) VALUES (?, ?, ?, ?, 'pending')`,
      [req.user.id, start_date, end_date, reason]
    );
    res.status(201).json({ message: "Leave request submitted for admin approval.", id: ins.insertId });
  } catch (err) {
    res.status(500).json({ message: "Failed to submit leave request.", detail: err.message });
  }
});

router.get("/employee/documents", async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT id, doc_type, doc_number, status, rejection_reason, uploaded_at
       FROM user_documents WHERE user_id = ?
       ORDER BY uploaded_at DESC`,
      [req.user.id]
    );
    res.json({ data: rows });
  } catch (err) {
    res.status(500).json({ message: "Failed to load documents.", detail: err.message });
  }
});

router.post("/employee/documents", upload.single("document"), async (req, res) => {
  try {
    const { doc_type = "cnic", doc_number } = req.body;
    const filename = req.file ? req.file.filename : "pending-upload.png";
    const [ins] = await pool.query(
      `INSERT INTO user_documents (user_id, doc_type, doc_number, doc_image, status) VALUES (?, ?, ?, ?, 'pending')`,
      [req.user.id, doc_type, doc_number || null, filename]
    );
    res.status(201).json({ message: "Document uploaded and queued for admin verification.", id: ins.insertId });
  } catch (err) {
    res.status(500).json({ message: "Failed to upload document.", detail: err.message });
  }
});

router.get("/employee/payments", async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT p.id, p.amount, p.employee_fee, p.method, p.status, p.payment_type, p.reference_no, p.paid_at, p.created_at,
              u.name AS employer_name
       FROM payments p
       LEFT JOIN users u ON p.payer_id = u.id
       WHERE p.payee_id = ?
       ORDER BY p.created_at DESC`,
      [req.user.id]
    );
    res.json({ data: rows });
  } catch (err) {
    res.status(500).json({ message: "Failed to load payment history.", detail: err.message });
  }
});

module.exports = router;
