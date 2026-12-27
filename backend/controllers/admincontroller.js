const pool = require('../config/db'); // Database connection

// ============================
// Get Top Employees of the Month
// ============================
const getTopEmployeesOfMonth = async (req, res) => {
  try {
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
      WHERE f.created_at BETWEEN ? AND ?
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

// ============================
// Declare Employee of the Month
// ============================
const declareEmployeeOfTheMonth = async (req, res) => {
  const { employeeId } = req.body;

  try {
    // Check if employee exists
    const [employee] = await pool.query('SELECT id, name FROM users WHERE id = ?', [employeeId]);

    if (!employee.length) {
      return res.status(404).json({ message: "Employee not found" });
    }

    // Update the employee record with Employee of the Month award
    const [result] = await pool.query(
      'UPDATE users SET employee_of_the_month = 1 WHERE id = ?',
      [employeeId]
    );

    if (result.affectedRows === 0) {
      return res.status(400).json({ message: "Failed to award Employee of the Month" });
    }

    res.status(200).json({ message: `Employee of the Month awarded to ${employee[0].name}` });
  } catch (err) {
    console.error("Error declaring Employee of the Month:", err);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { getTopEmployeesOfMonth, declareEmployeeOfTheMonth };
