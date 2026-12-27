// backend/routes/paymentRoutes.js
const express = require("express");
const router = express.Router();
const { createPaymentRecord, updatePaymentStatusRecord } = require("../controllers/paymentcontroller");
const authMiddleware = require("../middleware/verifyToken");

// POST: Create a payment request (Employer paying Service Provider)
router.post("/payments", authMiddleware, createPaymentRecord);

// PUT: Update payment status (completed or failed)
router.put("/payments/status", authMiddleware, updatePaymentStatusRecord);

module.exports = router;
