// backend/routes/contractRoutes.js
const express = require("express");
const router = express.Router();
const { createContractRecord, getContracts, manageContractStatus } = require("../controllers/contractcontroller");
const authMiddleware = require("../middleware/verifyToken");

// POST: Employer creates a new contract for the employee
router.post("/contracts", authMiddleware, createContractRecord);

// GET: Get all contracts for the current user (employer or employee)
router.get("/contracts", authMiddleware, getContracts);

// PUT: Update contract status (approved/rejected)
router.put("/contracts/:contractId/status", authMiddleware, manageContractStatus);

module.exports = router;
