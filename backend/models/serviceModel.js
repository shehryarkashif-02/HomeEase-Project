// backend/models/servicesModel.js
const pool = require("../config/db");

// Add a new service (service provider lists a service)
const createService = async (userId, title, description, hourlyRate) => {
  try {
    const [result] = await pool.query(
      `INSERT INTO services (user_id, title, description, hourly_rate) 
       VALUES (?, ?, ?, ?)`,
      [userId, title, description || null, hourlyRate || null]
    );
    return result;
  } catch (err) {
    console.error("Create service error:", err);
    throw new Error("Error creating service");
  }
};

// Get all services for a specific user (service provider)
const getServices = async (userId) => {
  try {
    const [services] = await pool.query(
      `SELECT id, title, description, hourly_rate, created_at FROM services WHERE user_id = ?`,
      [userId]
    );
    return services;
  } catch (err) {
    console.error("Get services error:", err);
    throw new Error("Error fetching services");
  }
};

// Delete a service
const deleteService = async (serviceId, userId) => {
  try {
    const [result] = await pool.query(
      `DELETE FROM services WHERE id = ? AND user_id = ?`,
      [serviceId, userId]
    );
    return result;
  } catch (err) {
    console.error("Delete service error:", err);
    throw new Error("Error deleting service");
  }
};

module.exports = { createService, getServices, deleteService };
