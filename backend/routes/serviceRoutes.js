// backend/routes/serviceRoutes.js
const express = require("express");
const router = express.Router();
const { addService, getUserServices, removeService } = require("../controllers/servicecontroller");
const authMiddleware = require("../middleware/verifyToken");

// Add a new service
router.post("/me/services", authMiddleware, addService);

// Get all services for the current user
router.get("/me/services", authMiddleware, getUserServices);

// Delete a service
router.delete("/me/services/:id", authMiddleware, removeService);

module.exports = router;
