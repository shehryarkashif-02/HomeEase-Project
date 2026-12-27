// backend/controllers/adminOperationsController.js
// Admin endpoints for Services, Jobs/Bookings/Waiting-List, Contracts, Attendance, and Leaves
const pool = require("../config/db");
const { recordAdminAudit } = require("../utils/auditLogger");
const sendNotification = require("../utils/sendNotification");
const { generateContractPdf } = require("../utils/pdfGenerator");

// ======================== SERVICES ========================
const listServicesAdmin = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT s.id, s.name, s.description,
              COALESCE(s.category, 'General') AS category,
              COALESCE(s.hourly_rate, 0) AS hourly_rate,
              COALESCE(s.monthly_rate, 0) AS monthly_rate,
              COALESCE(s.is_active, TRUE) AS is_active,
              COUNT(DISTINCT b.id) AS bookings_count
       FROM services s
       LEFT JOIN jobs j ON j.service_id = s.id
       LEFT JOIN bookings b ON b.job_id = j.id
       GROUP BY s.id
       ORDER BY bookings_count DESC, s.name ASC`
    );
    res.json({ data: rows });
  } catch (err) {
    console.error("listServicesAdmin error:", err);
    res.status(500).json({ message: "Failed to load services.", detail: err.message });
  }
};

const createServiceAdmin = async (req, res) => {
  try {
    const { name, description, category, hourly_rate, monthly_rate } = req.body;
    if (!name) return res.status(400).json({ message: "Service name is required." });

    const [result] = await pool.query(
      `INSERT INTO services (name, description, category, hourly_rate, monthly_rate, is_active)
       VALUES (?, ?, ?, ?, ?, TRUE)`,
      [name, description || null, category || "General", hourly_rate || null, monthly_rate || null]
    );

    await recordAdminAudit({
      adminId: req.user.id,
      adminEmail: req.user.email,
      action: "SERVICE_CREATED",
      entityType: "service",
      entityId: result.insertId,
      updatedValue: { name, category, hourly_rate, monthly_rate },
      ipAddress: req.ip,
    });

    res.status(201).json({ message: "Service created", id: result.insertId });
  } catch (err) {
    console.error("createServiceAdmin error:", err);
    res.status(500).json({ message: "Failed to create service.", detail: err.message });
  }
};

const updateServiceAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, category, hourly_rate, monthly_rate, is_active } = req.body;
    await pool.query(
      `UPDATE services SET
         name = COALESCE(?, name),
         description = COALESCE(?, description),
         category = COALESCE(?, category),
         hourly_rate = COALESCE(?, hourly_rate),
         monthly_rate = COALESCE(?, monthly_rate),
         is_active = COALESCE(?, is_active)
       WHERE id = ?`,
      [name ?? null, description ?? null, category ?? null, hourly_rate ?? null, monthly_rate ?? null, is_active ?? null, id]
    );
    await recordAdminAudit({
      adminId: req.user.id,
      adminEmail: req.user.email,
      action: "SERVICE_UPDATED",
      entityType: "service",
      entityId: id,
      updatedValue: req.body,
      ipAddress: req.ip,
    });
    res.json({ message: "Service updated" });
  } catch (err) {
    console.error("updateServiceAdmin error:", err);
    res.status(500).json({ message: "Failed to update service.", detail: err.message });
  }
};

// ======================== BOOKINGS & WAITING LIST ========================
const listBookingsAdmin = async (req, res) => {
  try {
    const { status } = req.query;
    const where = status && status !== "all" ? "WHERE b.status = ?" : "";
    const params = status && status !== "all" ? [status] : [];

    const [rows] = await pool.query(
      `SELECT b.id, b.status, b.created_at, j.city, j.description,
              s.name AS service_name,
              emp.name AS employer_name, emp.id AS employer_id,
              stf.name AS employee_name, stf.id AS employee_id
       FROM bookings b
       LEFT JOIN jobs j ON b.job_id = j.id
       LEFT JOIN services s ON j.service_id = s.id
       LEFT JOIN users emp ON b.employer_id = emp.id
       LEFT JOIN users stf ON b.employee_id = stf.id
       ${where}
       ORDER BY b.created_at DESC`,
      params
    );

    const [waitingList] = await pool
      .query(
        `SELECT w.id, w.role, w.city, w.created_at, u.name AS user_name, s.name AS service_name
         FROM waiting_list w
         JOIN users u ON w.user_id = u.id
         JOIN services s ON w.service_id = s.id
         ORDER BY w.created_at DESC`
      )
      .catch(() => [[]]);

    res.json({ data: rows, waitingList });
  } catch (err) {
    console.error("listBookingsAdmin error:", err);
    res.status(500).json({ message: "Failed to load bookings.", detail: err.message });
  }
};

const updateBookingStatusAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    if (!["pending", "confirmed", "completed", "cancelled"].includes(status)) {
      return res.status(400).json({ message: "Invalid booking status." });
    }
    const [r] = await pool.query("UPDATE bookings SET status = ? WHERE id = ?", [status, id]);
    if (r.affectedRows === 0) return res.status(404).json({ message: "Booking not found" });

    await recordAdminAudit({
      adminId: req.user.id,
      adminEmail: req.user.email,
      action: "BOOKING_STATUS_UPDATED",
      entityType: "booking",
      entityId: id,
      updatedValue: { status },
      ipAddress: req.ip,
    });
    res.json({ message: `Booking #${id} updated to ${status}` });
  } catch (err) {
    console.error("updateBookingStatusAdmin error:", err);
    res.status(500).json({ message: "Failed to update booking.", detail: err.message });
  }
};

// ======================== CONTRACTS ========================
const listContractsAdmin = async (req, res) => {
  try {
    const { status } = req.query;
    const where = status && status !== "all" ? "WHERE status = ?" : "";
    const params = status && status !== "all" ? [status] : [];
    const [rows] = await pool.query(
      `SELECT id, employer_id, employee_id, employer_name, employee_name, service,
              salary, job_type, location, start_date, end_date, status, created_at
       FROM contracts ${where}
       ORDER BY end_date ASC`,
      params
    );
    res.json({ data: rows });
  } catch (err) {
    console.error("listContractsAdmin error:", err);
    res.status(500).json({ message: "Failed to load contracts.", detail: err.message });
  }
};

const updateContractAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, end_date } = req.body;
    await pool.query(
      `UPDATE contracts SET status = COALESCE(?, status), end_date = COALESCE(?, end_date) WHERE id = ?`,
      [status || null, end_date || null, id]
    );
    await recordAdminAudit({
      adminId: req.user.id,
      adminEmail: req.user.email,
      action: "CONTRACT_UPDATED",
      entityType: "contract",
      entityId: id,
      updatedValue: { status, end_date },
      ipAddress: req.ip,
    });
    res.json({ message: "Contract updated" });
  } catch (err) {
    console.error("updateContractAdmin error:", err);
    res.status(500).json({ message: "Failed to update contract.", detail: err.message });
  }
};

const downloadContractAdmin = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM contracts WHERE id = ?", [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: "Contract not found" });
    const c = rows[0];
    const buf = await generateContractPdf(
      c.id, c.employer_name, c.employee_name, c.service, c.salary, c.job_type, c.location, c.start_date, c.end_date
    );
    res.setHeader("Content-Disposition", `attachment; filename="Contract_${c.id}.txt"`);
    res.send(buf);
  } catch (err) {
    console.error("downloadContractAdmin error:", err);
    res.status(500).json({ message: "Failed to download contract.", detail: err.message });
  }
};

// ======================== ATTENDANCE & LEAVES ========================
const listAttendanceAdmin = async (req, res) => {
  try {
    const { date, status } = req.query;
    const conditions = [];
    const params = [];
    if (date) {
      conditions.push("a.created_at::date = ?");
      params.push(date);
    }
    if (status && status !== "all") {
      conditions.push("a.status = ?");
      params.push(status);
    }
    const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
    const [rows] = await pool.query(
      `SELECT a.id, a.user_id, u.name AS employee_name, u.city, a.status,
              a.check_in, a.check_out, a.latitude, a.longitude, a.created_at
       FROM attendance a
       JOIN users u ON a.user_id = u.id
       ${where}
       ORDER BY a.created_at DESC LIMIT 200`,
      params
    );
    res.json({ data: rows });
  } catch (err) {
    console.error("listAttendanceAdmin error:", err);
    res.status(500).json({ message: "Failed to load attendance.", detail: err.message });
  }
};

const correctAttendanceAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;
    if (!["present", "absent", "late", "leave"].includes(status)) {
      return res.status(400).json({ message: "Invalid attendance status." });
    }
    await pool.query("UPDATE attendance SET status = ?, notes = COALESCE(?, notes) WHERE id = ?", [status, notes || null, id]);
    await recordAdminAudit({
      adminId: req.user.id,
      adminEmail: req.user.email,
      action: "ATTENDANCE_CORRECTED",
      entityType: "attendance",
      entityId: id,
      updatedValue: { status, notes },
      ipAddress: req.ip,
    });
    res.json({ message: "Attendance updated" });
  } catch (err) {
    console.error("correctAttendanceAdmin error:", err);
    res.status(500).json({ message: "Failed to update attendance.", detail: err.message });
  }
};

const listLeavesAdmin = async (req, res) => {
  try {
    const { status } = req.query;
    const where = status && status !== "all" ? "WHERE l.status = ?" : "";
    const params = status && status !== "all" ? [status] : [];
    const [rows] = await pool.query(
      `SELECT l.id, l.user_id, u.name AS employee_name, u.city, l.start_date, l.end_date,
              l.reason, l.status, l.review_notes, l.created_at
       FROM leave_requests l
       JOIN users u ON l.user_id = u.id
       ${where}
       ORDER BY l.created_at DESC`,
      params
    );
    res.json({ data: rows });
  } catch (err) {
    console.error("listLeavesAdmin error:", err);
    res.status(500).json({ message: "Failed to load leave requests.", detail: err.message });
  }
};

const decideLeaveAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, review_notes } = req.body;
    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Use approved or rejected." });
    }
    const [rows] = await pool.query("SELECT user_id FROM leave_requests WHERE id = ?", [id]);
    if (!rows.length) return res.status(404).json({ message: "Leave request not found" });

    await pool.query(
      `UPDATE leave_requests SET status = ?, reviewed_by = ?, review_notes = ?, reviewed_at = NOW() WHERE id = ?`,
      [status, req.user.id, review_notes || null, id]
    );

    await sendNotification(
      rows[0].user_id,
      `Your leave request #${id} has been ${status}.${review_notes ? ` Note: ${review_notes}` : ""}`
    ).catch(() => {});

    await recordAdminAudit({
      adminId: req.user.id,
      adminEmail: req.user.email,
      action: `LEAVE_${status.toUpperCase()}`,
      entityType: "leave_request",
      entityId: id,
      updatedValue: { status, review_notes },
      ipAddress: req.ip,
    });
    res.json({ message: `Leave request ${status}` });
  } catch (err) {
    console.error("decideLeaveAdmin error:", err);
    res.status(500).json({ message: "Failed to update leave request.", detail: err.message });
  }
};

module.exports = {
  listServicesAdmin,
  createServiceAdmin,
  updateServiceAdmin,
  listBookingsAdmin,
  updateBookingStatusAdmin,
  listContractsAdmin,
  updateContractAdmin,
  downloadContractAdmin,
  listAttendanceAdmin,
  correctAttendanceAdmin,
  listLeavesAdmin,
  decideLeaveAdmin,
};
