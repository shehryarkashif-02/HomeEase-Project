// backend/controllers/serviceController.js
const { createService, getServices, deleteService } = require("../models/serviceModel");

// Add a new service (service provider lists a service)
const addService = async (req, res) => {
  const { title, description, hourlyRate } = req.body;
  const userId = req.user.id; // From JWT payload

  try {
    if (!title) {
      return res.status(400).json({ message: "Service title is required" });
    }

    const result = await createService(userId, title, description, hourlyRate);
    res.status(201).json({ message: "Service added successfully", serviceId: result.insertId });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get all services for the current user (service provider)
const getUserServices = async (req, res) => {
  const userId = req.user.id;

  try {
    const services = await getServices(userId);
    res.json(services);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Delete a service (service provider removes a service)
const removeService = async (req, res) => {
  const { serviceId } = req.params;
  const userId = req.user.id;

  try {
    const result = await deleteService(serviceId, userId);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Service not found or not yours" });
    }
    res.json({ message: "Service deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { addService, getUserServices, removeService };
