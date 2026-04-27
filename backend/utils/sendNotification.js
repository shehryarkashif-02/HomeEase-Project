// backend/utils/sendNotification.js
const pool = require("../config/db");

async function sendNotification(userId, message) {
  try {
    await pool.query(
      "INSERT INTO notifications (user_id, message) VALUES (?, ?)",
      [userId, message]
    );
    console.log("✅ Notification sent to user:", userId);
  } catch (error) {
    console.error("❌ Error sending notification:", error.message);
  }
}

module.exports = sendNotification;
