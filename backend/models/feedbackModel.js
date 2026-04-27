// backend/models/feedbackModel.js
const pool = require('../config/db');  // Import the MySQL connection pool

// Function to create feedback
const createFeedback = async (employer_id, employee_id, booking_id, rating, comments) => {
  const [result] = await pool.execute(
    `INSERT INTO feedback (employer_id, employee_id, booking_id, rating, comments) 
     VALUES (?, ?, ?, ?, ?)`,
    [employer_id, employee_id, booking_id, rating, comments]
  );
  return result.insertId;  // Return the ID of the newly created feedback
};

// Function to get feedback by ID
const getFeedbackById = async (feedbackId) => {
  const [rows] = await pool.execute('SELECT * FROM feedback WHERE id = ?', [feedbackId]);
  return rows[0];  // Return the first feedback record or undefined if not found
};

// Function to get feedback for a specific job
const getFeedbackByJobId = async (jobId) => {
  const [rows] = await pool.execute('SELECT * FROM feedback WHERE booking_id = ?', [jobId]);
  return rows;
};

// Function to get feedback for a specific employee
const getFeedbackForEmployee = async (employeeId) => {
  const [rows] = await pool.execute('SELECT * FROM feedback WHERE employee_id = ?', [employeeId]);
  return rows;
};

// Function to get feedback for a specific employer
const getFeedbackForEmployer = async (employerId) => {
  const [rows] = await pool.execute('SELECT * FROM feedback WHERE employer_id = ?', [employerId]);
  return rows;
};

// Exporting the functions to be used in controllers
module.exports = {
  createFeedback,
  getFeedbackById,
  getFeedbackByJobId,
  getFeedbackForEmployee,
  getFeedbackForEmployer
};
