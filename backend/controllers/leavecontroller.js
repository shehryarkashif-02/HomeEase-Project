// backend/controllers/leaveController.js
const { createLeaveRequest, getEmployeeLeaveRequests, updateLeaveStatus } = require("../models/leaveModel");

// Employee: Create a leave request
const requestLeave = async (req, res) => {
  const { startDate, endDate, reason } = req.body;
  const userId = req.user.id; // From JWT payload

  try {
    if (!startDate || !endDate || !reason) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const result = await createLeaveRequest(userId, startDate, endDate, reason);
    res.status(201).json({ message: "Leave request submitted successfully", leaveId: result.insertId });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get all leave requests for an employee
const getEmployeeLeaves = async (req, res) => {
  const userId = req.user.id;

  try {
    const leaves = await getEmployeeLeaveRequests(userId);
    res.json(leaves);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Admin/Employer: Approve or reject a leave request
const manageLeaveRequest = async (req, res) => {
  const { leaveId } = req.params;
  const { status } = req.body;

  try {
    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status (approved/rejected)" });
    }

    const result = await updateLeaveStatus(leaveId, status);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Leave request not found" });
    }

    res.json({ message: `Leave request ${status} successfully` });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { requestLeave, getEmployeeLeaves, manageLeaveRequest };
