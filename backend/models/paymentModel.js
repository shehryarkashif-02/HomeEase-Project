// backend/models/paymentModel.js
const pool = require("../config/db");

// Create a payment record
const createPayment = async (employerId, serviceProviderId, amount, paymentMethod) => {
  try {
    const [result] = await pool.query(
      `INSERT INTO payments (employer_id, service_provider_id, amount, payment_method, status) 
       VALUES (?, ?, ?, ?, 'pending')`,
      [employerId, serviceProviderId, amount, paymentMethod]
    );
    return result;
  } catch (err) {
    console.error("Create payment error:", err);
    throw new Error("Error creating payment record");
  }
};

// Update payment status (completed or failed)
const updatePaymentStatus = async (paymentId, status) => {
  try {
    const [result] = await pool.query(
      `UPDATE payments SET status = ? WHERE id = ?`,
      [status, paymentId]
    );
    return result;
  } catch (err) {
    console.error("Update payment status error:", err);
    throw new Error("Error updating payment status");
  }
};

module.exports = { createPayment, updatePaymentStatus };
