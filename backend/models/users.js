// backend/models/users.js
const pool = require('../config/db');  // Import the MySQL connection pool

// Function to get a user by email
const getUserByEmail = async (email) => {
  const [rows] = await pool.execute('SELECT * FROM users WHERE email = ?', [email]);
  return rows[0];  // Return the first row (user) or undefined if not found
};

// Function to create a new user
const createUser = async (name, email, password, role, employmentStatus) => {
  const [result] = await pool.execute(
    'INSERT INTO users (name, email, password, role, employmentStatus) VALUES (?, ?, ?, ?, ?)',
    [name, email, password, role, employmentStatus]
  );
  return result.insertId;  // Return the ID of the newly created user
};

// Function to update a user's password
const updateUserPassword = async (email, newPassword) => {
  const [result] = await pool.execute(
    'UPDATE users SET password = ? WHERE email = ?',
    [newPassword, email]
  );
  return result.affectedRows;  // Return number of affected rows
};

// Function to get all users (optional)
const getAllUsers = async () => {
  const [rows] = await pool.execute('SELECT * FROM users');
  return rows;
};

module.exports = { getUserByEmail, createUser, updateUserPassword, getAllUsers };
