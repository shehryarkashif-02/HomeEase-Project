const pool = require('../config/db'); // Database connection

// Get top 5 employees based on feedback and ratings for the current month
const getTopEmployeesOfMonth = async (req, res) => {
  try {
    // Get the start and end of the current month
    const currentMonthStart = new Date();
    currentMonthStart.setDate(1); // Set the start of the month
    currentMonthStart.setHours(0, 0, 0, 0);

    const currentMonthEnd = new Date(currentMonthStart);
    currentMonthEnd.setMonth(currentMonthEnd.getMonth() + 1); // Set to next month (for the end date)
    currentMonthEnd.setHours(23, 59, 59, 999); // End of the current month

    // SQL query to calculate average ratings and get top 5 employees
    const query = `
      SELECT f.employee_id, u.name AS employee_name, 
        AVG(f.rating) AS average_rating, 
        COUNT(f.id) AS total_feedbacks
      FROM feedback f
      JOIN users u ON f.employee_id = u.id
      WHERE f.createdAt BETWEEN ? AND ?
      GROUP BY f.employee_id
      ORDER BY average_rating DESC
      LIMIT 5;
    `;

    const [topEmployees] = await pool.query(query, [
      currentMonthStart.toISOString().slice(0, 19).replace('T', ' '), // Start of the current month
      currentMonthEnd.toISOString().slice(0, 19).replace('T', ' ')  // End of the current month
    ]);

    res.status(200).json(topEmployees);
  } catch (err) {
    console.error("Error getting top employees:", err);
    res.status(500).json({ message: "Error fetching top employees" });
  }
};

module.exports = { getTopEmployeesOfMonth };
