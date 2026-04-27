// backend/utils/salaryScheduler.js
const cron = require("node-cron");
const pool = require("../config/db");
const sendNotification = require("./sendNotification");

/**
 * Salary scheduler
 *
 * Runs on 1st day of each month at 00:00 (server time) and creates 'monthly' payments
 * for active full-time employees who have monthly_salary set in employee_profiles table.
 *
 * Behavior:
 *  - If employer/employee relationship is ambiguous we assume the user's "employer" field
 *    is on jobs/bookings. This scheduler tries to find the employer by looking up the
 *    latest job/booking where the employee is linked. If none found, scheduler will skip.
 *
 *  - Payments are created with status = 'pending' and payment_type = 'monthly'.
 *    method defaults to 'cash' (changeable).
 *
 *  - Inserts audit rows into salary_logs.
 *
 * NOTE: You can call runNow() for immediate test run.
 */

async function processMonthlySalaries() {
  console.log("salaryScheduler: starting salary run at", new Date().toISOString());

  try {
    // 1. Find active full-time employees with monthly_salary
    const [employees] = await pool.query(
      `SELECT ep.user_id, ep.monthly_salary, u.id AS user_id_check
       FROM employee_profiles ep
       JOIN users u ON u.id = ep.user_id
       WHERE ep.employment_type = 'full_time' AND ep.is_active = TRUE AND ep.monthly_salary IS NOT NULL`
    );

    if (!employees || employees.length === 0) {
      console.log("salaryScheduler: no active full-time employees with monthly_salary found.");
      return;
    }

    for (const emp of employees) {
      const userId = emp.user_id;
      const amount = Number(emp.monthly_salary);

      if (!amount || amount <= 0) {
        console.warn(`salaryScheduler: skipping user ${userId} due to invalid monthly_salary`);
        continue;
      }

      // Find employer for this employee:
      // Prefer bookings table (active bookings) to find employer_id.
      // If multiple exist, pick the latest employer who booked them.
      const [bookingRows] = await pool.query(
        `SELECT employer_id FROM bookings WHERE employee_id = ? ORDER BY created_at DESC LIMIT 1`,
        [userId]
      );

      if (!bookingRows || bookingRows.length === 0) {
        // if employer not found, skip or optionally create payment with employer_id = NULL
        console.warn(`salaryScheduler: no employer found for employee ${userId}. Skipping.`);
        // Option: create a 'scheduled' log for admin to assign
        await pool.query(
          `INSERT INTO salary_logs (user_id, employer_id, amount, admin_fee_total, status)
           VALUES (?, NULL, ?, ?, 'failed')`,
          [userId, amount, (amount * 0.05).toFixed(2)]
        );
        continue;
      }

      const employerId = bookingRows[0].employer_id;

      // Fee calculations
      const admin_fee_total = Number((amount * 0.05).toFixed(2));
      const employer_fee = Number((amount * 0.025).toFixed(2));
      const employee_fee = Number((amount * 0.025).toFixed(2));

      // Insert into payments table: payment_type = 'monthly'
      const [ins] = await pool.query(
        `INSERT INTO payments
         (booking_id, payer_id, payee_id, amount, admin_fee_total, employer_fee, employee_fee,
          method, status, payment_type)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          null, // booking_id null for monthly (unless you want to tie one)
          employerId, // payer_id: employer must pay salary
          userId, // payee_id: employee
          amount,
          admin_fee_total,
          employer_fee,
          employee_fee,
          "cash", // default method; change if you have auto-gateway
          "pending",
          "monthly",
        ]
      );

      const paymentId = ins.insertId;

      // Log in salary_logs
      await pool.query(
        `INSERT INTO salary_logs (user_id, employer_id, payment_id, amount, admin_fee_total, status)
         VALUES (?, ?, ?, ?, ?, 'payment_created')`,
        [userId, employerId, paymentId, amount, admin_fee_total]
      );

      // Notifications
      await sendNotification(userId, `📢 Monthly salary of Rs.${amount} scheduled (payment id ${paymentId}).`);
      await sendNotification(employerId, `📢 Monthly salary of Rs.${amount} created for employee (id ${userId}). Payment id ${paymentId}.`);

      console.log(`salaryScheduler: created monthly payment ${paymentId} for employee ${userId} employer ${employerId}`);
    }

    console.log("salaryScheduler: completed run.");
  } catch (err) {
    console.error("salaryScheduler error:", err);
  }
}

function startScheduler() {
  // Cron: run at 00:00 on 1st day of every month
  // (server timezone). Format: minute hour day-of-month month day-of-week
  cron.schedule("0 0 1 * *", async () => {
    console.log("salaryScheduler: cron triggered");
    await processMonthlySalaries();
  });

  console.log("salaryScheduler: scheduled to run at 00:00 on 1st day of each month.");
}

// helper to run immediately (for testing)
async function runNow() {
  await processMonthlySalaries();
}

module.exports = { startScheduler, runNow, processMonthlySalaries };
