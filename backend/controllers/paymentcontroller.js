// backend/controllers/paymentController.js
const { createPayment, updatePaymentStatus } = require("../models/paymentModel");

// Create a new payment (Employer makes payment)
const createPaymentRecord = async (req, res) => {
  const { serviceProviderId, amount, paymentMethod } = req.body;
  const employerId = req.user.id; // From JWT payload

  try {
    if (!serviceProviderId || !amount || !paymentMethod) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const payment = await createPayment(employerId, serviceProviderId, amount, paymentMethod);
    res.status(201).json({ message: "Payment request created successfully", paymentId: payment.insertId });
  } catch (err) {
    console.error("Payment creation error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Update the payment status (e.g., completed or failed)
const updatePaymentStatusRecord = async (req, res) => {
  const { paymentId, status } = req.body;

  try {
    if (!["completed", "failed"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const result = await updatePaymentStatus(paymentId, status);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Payment not found" });
    }

    res.json({ message: "Payment status updated successfully" });
  } catch (err) {
    console.error("Update payment status error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { createPaymentRecord, updatePaymentStatusRecord };
