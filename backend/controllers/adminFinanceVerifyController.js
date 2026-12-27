// backend/controllers/adminFinanceVerifyController.js
// Finance/Payments (with transactional settlement) & Protected Verification Center
const path = require("path");
const fs = require("fs");
const pool = require("../config/db");
const { recordAdminAudit } = require("../utils/auditLogger");
const sendNotification = require("../utils/sendNotification");

// ======================== FINANCE & PAYMENTS ========================
const listPaymentsAdmin = async (req, res) => {
  try {
    const { status, type } = req.query;
    const conditions = [];
    const params = [];

    if (status && status !== "all") {
      conditions.push("p.status = ?");
      params.push(status);
    }
    if (type && type !== "all") {
      conditions.push("p.payment_type = ?");
      params.push(type);
    }
    const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

    const [rows] = await pool.query(
      `SELECT p.id, p.booking_id, p.amount, p.admin_fee_total, p.employer_fee, p.employee_fee,
              p.method, p.status, p.payment_type, p.reference_no, p.due_date, p.paid_at, p.created_at,
              payer.name AS employer_name, payee.name AS employee_name
       FROM payments p
       LEFT JOIN users payer ON p.payer_id = payer.id
       LEFT JOIN users payee ON p.payee_id = payee.id
       ${where}
       ORDER BY p.created_at DESC
       LIMIT 200`,
      params
    );

    const [[summary]] = await pool.query(
      `SELECT
        COALESCE(SUM(CASE WHEN status = 'completed' THEN amount ELSE 0 END), 0) AS completed_total,
        COALESCE(SUM(CASE WHEN status = 'completed' THEN COALESCE(admin_fee_total, 0) ELSE 0 END), 0) AS platform_fees,
        COALESCE(SUM(CASE WHEN status = 'pending' THEN amount ELSE 0 END), 0) AS pending_total,
        COALESCE(SUM(CASE WHEN status = 'overdue' THEN amount ELSE 0 END), 0) AS overdue_total,
        COALESCE(SUM(CASE WHEN status = 'failed' THEN amount ELSE 0 END), 0) AS failed_total
       FROM payments`
    );

    res.json({ data: rows, summary });
  } catch (err) {
    console.error("listPaymentsAdmin error:", err);
    res.status(500).json({ message: "Failed to load payments.", detail: err.message });
  }
};

// POST /api/admin/payments/:id/settle (Transactional settlement requiring reference_no)
const settlePaymentAdmin = async (req, res) => {
  const { id } = req.params;
  const { reference_no, method } = req.body;

  if (!reference_no || !String(reference_no).trim()) {
    return res.status(400).json({
      message: "Settlement requires a verified bank/gateway reference number.",
    });
  }

  let conn;
  try {
    conn = await pool.getConnection();
    await conn.beginTransaction();

    const [rows] = await conn.query("SELECT * FROM payments WHERE id = ? FOR UPDATE", [id]);
    if (!rows.length) {
      await conn.rollback();
      return res.status(404).json({ message: "Payment record not found" });
    }
    const payment = rows[0];
    if (payment.status === "completed") {
      await conn.rollback();
      return res.status(409).json({ message: "Payment is already settled." });
    }

    await conn.query(
      `UPDATE payments
       SET status = 'completed',
           reference_no = ?,
           method = COALESCE(?, method),
           paid_at = NOW()
       WHERE id = ?`,
      [String(reference_no).trim(), method || null, id]
    );

    await conn.commit();

    await recordAdminAudit({
      adminId: req.user.id,
      adminEmail: req.user.email,
      action: "PAYMENT_SETTLED",
      entityType: "payment",
      entityId: id,
      previousValue: { status: payment.status },
      updatedValue: { status: "completed", reference_no: String(reference_no).trim() },
      ipAddress: req.ip,
    });

    if (payment.payee_id) {
      await sendNotification(payment.payee_id, `Payment #${id} of Rs. ${payment.amount} has been settled (Ref: ${reference_no}).`).catch(() => {});
    }

    res.json({ message: `Payment #${id} settled successfully.` });
  } catch (err) {
    if (conn) await conn.rollback().catch(() => {});
    console.error("settlePaymentAdmin error:", err);
    res.status(500).json({ message: "Failed to settle payment.", detail: err.message });
  } finally {
    if (conn) conn.release();
  }
};

// ======================== VERIFICATION CENTER ========================
const listVerificationsAdmin = async (req, res) => {
  try {
    const { scope = "all", status = "all" } = req.query;
    const conditions = [];
    const params = [];

    if (scope === "cnic") {
      conditions.push("d.doc_type = 'cnic'");
    } else if (scope === "documents") {
      conditions.push("d.doc_type <> 'cnic'");
    }
    if (status && status !== "all") {
      conditions.push("d.status = ?");
      params.push(status);
    }

    const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
    const [rows] = await pool.query(
      `SELECT d.id, d.user_id, u.name AS applicant_name, u.email, u.phone, u.city, u.role,
              d.doc_type, d.doc_number, d.ocr_extracted_text, d.status,
              d.rejection_reason, d.uploaded_at
       FROM user_documents d
       JOIN users u ON d.user_id = u.id
       ${where}
       ORDER BY d.uploaded_at DESC`,
      params
    );

    res.json({ data: rows });
  } catch (err) {
    console.error("listVerificationsAdmin error:", err);
    res.status(500).json({ message: "Failed to load verification queue.", detail: err.message });
  }
};

// Protected private document preview stream (never expose public file URLs)
const streamDocumentFile = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT doc_image FROM user_documents WHERE id = ?", [req.params.id]);
    if (!rows.length || !rows[0].doc_image) {
      return res.status(404).json({ message: "Document image not found" });
    }

    const safeFileName = path.basename(rows[0].doc_image);
    const fullPath = path.join(__dirname, "..", "uploads", "docs", safeFileName);
    if (!fs.existsSync(fullPath)) {
      return res.status(404).json({ message: "Document file missing on server storage" });
    }

    res.sendFile(fullPath);
  } catch (err) {
    console.error("streamDocumentFile error:", err);
    res.status(500).json({ message: "Failed to stream document.", detail: err.message });
  }
};

const decideVerificationAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const { action, reason } = req.body;
    if (!["verify", "reject"].includes(action)) {
      return res.status(400).json({ message: "Invalid action. Use verify or reject." });
    }
    if (action === "reject" && (!reason || !reason.trim())) {
      return res.status(400).json({ message: "Rejection reason is required." });
    }

    const newStatus = action === "verify" ? "verified" : "rejected";
    const [docs] = await pool.query("SELECT user_id, doc_type, status FROM user_documents WHERE id = ?", [id]);
    if (!docs.length) return res.status(404).json({ message: "Document not found" });

    await pool.query(
      `UPDATE user_documents SET status = ?, rejection_reason = ? WHERE id = ?`,
      [newStatus, action === "reject" ? reason.trim() : null, id]
    );

    await pool
      .query(
        `INSERT INTO document_audit (document_id, admin_id, action, notes) VALUES (?, ?, ?, ?)`,
        [id, req.user.id, newStatus, reason || null]
      )
      .catch(() => {});

    if (docs[0].doc_type === "cnic") {
      await pool
        .query(
          `UPDATE users SET cnic_verified = ?, cnic_verified_at = NOW(), cnic_verifier_id = ? WHERE id = ?`,
          [newStatus, req.user.id, docs[0].user_id]
        )
        .catch(() => {});
    }

    await sendNotification(
      docs[0].user_id,
      newStatus === "verified"
        ? `Your ${docs[0].doc_type.toUpperCase()} document has been approved.`
        : `Your ${docs[0].doc_type.toUpperCase()} document was rejected. Reason: ${reason}`
    ).catch(() => {});

    await recordAdminAudit({
      adminId: req.user.id,
      adminEmail: req.user.email,
      action: `DOCUMENT_${newStatus.toUpperCase()}`,
      entityType: "user_document",
      entityId: id,
      previousValue: { status: docs[0].status },
      updatedValue: { status: newStatus, reason: reason || null },
      ipAddress: req.ip,
    });

    res.json({ message: `Document ${newStatus} successfully.` });
  } catch (err) {
    console.error("decideVerificationAdmin error:", err);
    res.status(500).json({ message: "Failed to update verification.", detail: err.message });
  }
};

module.exports = {
  listPaymentsAdmin,
  settlePaymentAdmin,
  listVerificationsAdmin,
  streamDocumentFile,
  decideVerificationAdmin,
};
