// backend/models/jobModel.js
const pool = require('../config/db');  // Import the MySQL connection pool

// Function to get all jobs
const getAllJobs = async () => {
  const [rows] = await pool.execute('SELECT * FROM jobs');
  return rows;
};

// Function to get a job by its ID
const getJobById = async (jobId) => {
  const [rows] = await pool.execute('SELECT * FROM jobs WHERE id = ?', [jobId]);
  return rows[0];  // Return the first job or undefined if not found
};

// Function to create a new job
const createJob = async (title, description, employerId) => {
  const [result] = await pool.execute(
    'INSERT INTO jobs (title, description, employer_id) VALUES (?, ?, ?)',
    [title, description, employerId]
  );
  return result.insertId;  // Return the ID of the newly created job
};

// Function to update a job's status (example: change status to 'filled')
const updateJobStatus = async (jobId, status) => {
  const [result] = await pool.execute(
    'UPDATE jobs SET status = ? WHERE id = ?',
    [status, jobId]
  );
  return result.affectedRows;  // Return the number of affected rows
};

// Export the functions to be used in the controller
module.exports = { getAllJobs, getJobById, createJob, updateJobStatus };
