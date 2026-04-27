// backend/models/leaveModel.js
const pool = require("../config/db");

// Create a leave request
const createLeaveRequest = async (userId, startDate, endDate, reason) => {
  try {
    const [result] = await pool.query(
      `INSERT INTO leave_requests (user_id, start_date, end_date, reason, status) 
       VALUES (?, ?, ?, ?, 'pending')`,
      [userId, startDate, endDate, reason]
    );
    return result;
  } catch (err) {
    console.error("Create leave request error:", err);
    throw new Error("Error creating leave request");
  }
};

// Get all leave requests for an employee (with status)
const getEmployeeLeaveRequests = async (userId) => {
  try {
    const [leaves] = await pool.query(
      `SELECT * FROM leave_requests WHERE user_id = ? ORDER BY created_at DESC`,
      [userId]
    );
    return leaves;
  } catch (err) {
    console.error("Get employee leave requests error:", err);
    throw new Error("Error fetching leave requests");
  }
};

// Admin/Employer: Approve or Reject a leave request
const updateLeaveStatus = async (leaveId, status) => {
  try {
    const [result] = await pool.query(
      `UPDATE leave_requests SET status = ? WHERE id = ?`,
      [status, leaveId]
    );
    return result;
  } catch (err) {
    console.error("Update leave status error:", err);
    throw new Error("Error updating leave status");
  }
};

module.exports = { createLeaveRequest, getEmployeeLeaveRequests, updateLeaveStatus };
