// backend/routes/adminRoutes.js
// Complete Enterprise Admin API Router (RBAC Protected)
const express = require("express");
const pool = require("../config/db");
const router = express.Router();
const verifyToken = require("../middleware/verifyToken");
const adminMiddleware = require("../middleware/adminMiddleware");
const { requirePermission } = adminMiddleware;

// Controllers
const { getTopEmployeesOfMonth, declareEmployeeOfTheMonth } = require("../controllers/admincontroller");
const { getDashboardAnalytics } = require("../controllers/adminAnalyticsController");
const {
  listUsers,
  getUserProfile,
  createUserByAdmin,
  updateUserByAdmin,
  updateUserStatus,
  deleteUserSafely,
  listEmployees,
  listEmployers,
} = require("../controllers/adminPeopleController");
const {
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
} = require("../controllers/adminOperationsController");
const {
  listPaymentsAdmin,
  settlePaymentAdmin,
  listVerificationsAdmin,
  streamDocumentFile,
  decideVerificationAdmin,
} = require("../controllers/adminFinanceVerifyController");
const {
  listReviewsAdmin,
  deleteReviewAdmin,
  listComplaintsAdmin,
  updateComplaintAdmin,
  listNotificationsAdmin,
  broadcastNotificationAdmin,
  generateReportAdmin,
  listAdminAccounts,
  updateAdminRole,
  listAuditLogsAdmin,
  getPlatformSettings,
  updatePlatformSettings,
} = require("../controllers/adminGovernanceController");

// Enforce authentication + admin role across all routes in this router
router.use(verifyToken, adminMiddleware);

// ==================== PHASE 3: ANALYTICS ====================
router.get("/analytics/overview", requirePermission("dashboard.view"), getDashboardAnalytics);

// ==================== PHASE 4: USERS, EMPLOYEES, EMPLOYERS ====================
router.get("/users", requirePermission("users.view"), listUsers);
router.get("/users/:id/profile", requirePermission("users.view"), getUserProfile);
router.post("/users", requirePermission("users.edit"), createUserByAdmin);
router.put("/users/:id", requirePermission("users.edit"), updateUserByAdmin);
router.patch("/users/:id/status", requirePermission("users.edit"), updateUserStatus);
router.delete("/users/:id", requirePermission("users.delete"), deleteUserSafely);

router.get("/employees", requirePermission("employees.view"), listEmployees);
router.get("/employers", requirePermission("employers.view"), listEmployers);

// ==================== PHASE 5 & 6: OPERATIONS ====================
router.get("/services", requirePermission("services.view"), listServicesAdmin);
router.post("/services", requirePermission("services.manage"), createServiceAdmin);
router.put("/services/:id", requirePermission("services.manage"), updateServiceAdmin);

router.get("/bookings", requirePermission("bookings.view"), listBookingsAdmin);
router.patch("/bookings/:id/status", requirePermission("bookings.manage"), updateBookingStatusAdmin);

router.get("/contracts", requirePermission("contracts.view"), listContractsAdmin);
router.patch("/contracts/:id", requirePermission("contracts.manage"), updateContractAdmin);
router.get("/contracts/:id/download", requirePermission("contracts.view"), downloadContractAdmin);

router.get("/attendance", requirePermission("attendance.view"), listAttendanceAdmin);
router.put("/attendance/:id", requirePermission("attendance.manage"), correctAttendanceAdmin);

router.get("/leaves", requirePermission("leaves.view"), listLeavesAdmin);
router.patch("/leaves/:id/decision", requirePermission("leaves.approve"), decideLeaveAdmin);

// ==================== PHASE 7 & 8: FINANCE & VERIFICATION ====================
router.get("/payments", requirePermission("finance.view"), listPaymentsAdmin);
router.post("/payments/:id/settle", requirePermission("finance.settle"), settlePaymentAdmin);

router.get("/verifications", requirePermission("verifications.view"), listVerificationsAdmin);
router.get("/documents/:id/file", requirePermission("verifications.view"), streamDocumentFile);
router.post("/verifications/:id/decision", requirePermission("verifications.approve"), decideVerificationAdmin);

// ==================== PHASE 9, 10, 11: GOVERNANCE ====================
router.get("/reviews", requirePermission("reviews.view"), listReviewsAdmin);
router.delete("/reviews/:id", requirePermission("reviews.moderate"), deleteReviewAdmin);

router.get("/complaints", requirePermission("complaints.view"), listComplaintsAdmin);
router.patch("/complaints/:id", requirePermission("complaints.manage"), updateComplaintAdmin);

router.get("/notifications", requirePermission("notifications.view"), listNotificationsAdmin);
router.post("/notifications/send", requirePermission("notifications.send"), broadcastNotificationAdmin);

router.get("/reports/:type", requirePermission("reports.view"), generateReportAdmin);

router.get("/admins", requirePermission("admins.view"), listAdminAccounts);
router.patch("/admins/:id/role", requirePermission("admins.manage"), updateAdminRole);

router.get("/audit-logs", requirePermission("audit_logs.view"), listAuditLogsAdmin);

router.get("/settings", requirePermission("settings.view"), getPlatformSettings);
router.put("/settings", requirePermission("settings.manage"), updatePlatformSettings);

// ==================== PRESERVED LEGACY ADMIN ENDPOINTS ====================
router.get("/jobs", requirePermission("jobs.view"), async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT j.id, j.description, j.city, j.status, j.created_at, u.name AS employer, s.name AS service
       FROM jobs j
       JOIN users u ON j.employer_id = u.id
       JOIN services s ON j.service_id = s.id
       ORDER BY j.created_at DESC`
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/top-employees", requirePermission("dashboard.view"), getTopEmployeesOfMonth);
router.post("/declare-employee-of-the-month", requirePermission("employees.edit"), declareEmployeeOfTheMonth);

router.get("/documents", requirePermission("verifications.view"), listVerificationsAdmin);
router.post("/documents/:id/verify", requirePermission("verifications.approve"), decideVerificationAdmin);

module.exports = router;
