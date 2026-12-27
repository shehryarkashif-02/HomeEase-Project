// backend/routes/leaveRoutes.js
const express = require("express");
const router = express.Router();
const { requestLeave, getEmployeeLeaves, manageLeaveRequest } = require("../controllers/leavecontroller");
const authMiddleware = require("../middleware/verifyToken");
const adminMiddleware = require("../middleware/adminMiddleware");

// POST: Employee requests leave
router.post("/me/leave", authMiddleware, requestLeave);

// GET: Employee views all their leave requests
router.get("/me/leave", authMiddleware, getEmployeeLeaves);

// PUT: Admin/Employer manages leave request (approve/reject)
router.put("/admin/leave/:leaveId", authMiddleware, adminMiddleware, manageLeaveRequest);

module.exports = router;
