// backend/models/contractModel.js
const pool = require("../config/db");

// Create contract (Employer creates a contract with the employee)
const createContract = async (employerId, employeeId, employerName, employeeName, employerCnic, employeeCnic, service, salary, jobType, location, startDate, endDate) => {
  try {
    const [result] = await pool.query(
      `INSERT INTO contracts 
      (employer_id, employee_id, employer_name, employee_name, employer_cnic, employee_cnic, service, salary, job_type, location, start_date, end_date, status) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')`,
      [employerId, employeeId, employerName, employeeName, employerCnic, employeeCnic, service, salary, jobType, location, startDate, endDate]
    );
    return result;
  } catch (err) {
    console.error("Create contract error:", err);
    throw new Error("Error creating contract");
  }
};

// Get all contracts for a user (Employer or Employee)
const getUserContracts = async (userId) => {
  try {
    const [contracts] = await pool.query(
      `SELECT * FROM contracts WHERE employer_id = ? OR employee_id = ?`,
      [userId, userId]
    );
    return contracts;
  } catch (err) {
    console.error("Get contracts error:", err);
    throw new Error("Error fetching contracts");
  }
};

// Update contract status (approve or reject)
const updateContractStatus = async (contractId, status) => {
  try {
    const [result] = await pool.query(
      `UPDATE contracts SET status = ? WHERE id = ?`,
      [status, contractId]
    );
    return result;
  } catch (err) {
    console.error("Update contract status error:", err);
    throw new Error("Error updating contract status");
  }
};

module.exports = { createContract, getUserContracts, updateContractStatus };
