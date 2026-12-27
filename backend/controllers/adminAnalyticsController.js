// backend/controllers/adminAnalyticsController.js
// Real MySQL aggregation queries for Admin Dashboard (14 KPIs + 12 Charts)
const pool = require("../config/db");

function resolveDateRange(range = "30d", startDate, endDate) {
  const now = new Date();
  let start = new Date(now);
  let end = new Date(now);
  end.setHours(23, 59, 59, 999);

  switch (range) {
    case "today":
      start.setHours(0, 0, 0, 0);
      break;
    case "7d":
      start.setDate(now.getDate() - 7);
      start.setHours(0, 0, 0, 0);
      break;
    case "30d":
      start.setDate(now.getDate() - 30);
      start.setHours(0, 0, 0, 0);
      break;
    case "90d":
      start.setDate(now.getDate() - 90);
      start.setHours(0, 0, 0, 0);
      break;
    case "year":
      start = new Date(now.getFullYear(), 0, 1, 0, 0, 0);
      break;
    case "custom":
      if (startDate) start = new Date(`${startDate}T00:00:00`);
      if (endDate) end = new Date(`${endDate}T23:59:59`);
      break;
    default:
      start.setDate(now.getDate() - 30);
      start.setHours(0, 0, 0, 0);
  }

  const fmt = (d) => d.toISOString().slice(0, 19).replace("T", " ");
  return { startStr: fmt(start), endStr: fmt(end) };
}

async function safeQuery(sql, params = [], fallback = []) {
  try {
    const [rows] = await pool.query(sql, params);
    return rows;
  } catch (err) {
    if (err.code === "42P01" || err.code === "42703" || err.code === "ER_NO_SUCH_TABLE" || err.code === "ER_BAD_FIELD_ERROR") {
      return fallback;
    }
    throw err;
  }
}

const getDashboardAnalytics = async (req, res) => {
  try {
    const { range = "30d", startDate, endDate } = req.query;
    const { startStr, endStr } = resolveDateRange(range, startDate, endDate);

    // 1. User counts
    const [userSummary] = await safeQuery(
      `SELECT
        COUNT(*) AS total_users,
        SUM(CASE WHEN role = 'employer' THEN 1 ELSE 0 END) AS total_employers,
        SUM(CASE WHEN role = 'employee' THEN 1 ELSE 0 END) AS total_employees,
        SUM(CASE WHEN role = 'employee' AND COALESCE(status, 'active') = 'active' THEN 1 ELSE 0 END) AS active_employees
       FROM users`,
      [],
      [{ total_users: 0, total_employers: 0, total_employees: 0, active_employees: 0 }]
    );

    // 2. Pending verifications
    const [docSummary] = await safeQuery(
      `SELECT
        SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) AS pending,
        SUM(CASE WHEN status = 'verified' THEN 1 ELSE 0 END) AS approved,
        SUM(CASE WHEN status = 'rejected' THEN 1 ELSE 0 END) AS rejected
       FROM user_documents`,
      [],
      [{ pending: 0, approved: 0, rejected: 0 }]
    );

    // 3. Booking KPIs
    const [bookingSummary] = await safeQuery(
      `SELECT
        COUNT(*) AS total_bookings,
        SUM(CASE WHEN status = 'confirmed' THEN 1 ELSE 0 END) AS active_bookings,
        SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) AS completed_bookings,
        SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) AS pending_bookings,
        SUM(CASE WHEN status = 'cancelled' THEN 1 ELSE 0 END) AS cancelled_bookings
       FROM bookings
       WHERE created_at BETWEEN ? AND ?`,
      [startStr, endStr],
      [{ total_bookings: 0, active_bookings: 0, completed_bookings: 0, pending_bookings: 0, cancelled_bookings: 0 }]
    );

    // 4. Financial KPIs
    const [paymentSummary] = await safeQuery(
      `SELECT
        COALESCE(SUM(CASE WHEN status = 'completed' THEN amount ELSE 0 END), 0) AS total_revenue,
        COALESCE(SUM(CASE WHEN status = 'completed' THEN COALESCE(admin_fee_total, amount * 0.05) ELSE 0 END), 0) AS platform_earnings,
        COALESCE(SUM(CASE WHEN status = 'pending' THEN amount ELSE 0 END), 0) AS pending_payments,
        COALESCE(SUM(CASE WHEN status = 'overdue' THEN amount ELSE 0 END), 0) AS overdue_payments,
        SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) AS paid_count,
        SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) AS pending_count,
        SUM(CASE WHEN status = 'overdue' THEN 1 ELSE 0 END) AS overdue_count
       FROM payments
       WHERE created_at BETWEEN ? AND ?`,
      [startStr, endStr],
      [{ total_revenue: 0, platform_earnings: 0, pending_payments: 0, overdue_payments: 0, paid_count: 0, pending_count: 0, overdue_count: 0 }]
    );

    // 5. Revenue Overview & Monthly Revenue (grouped by month)
    const monthlyRevenue = await safeQuery(
      `SELECT
        TO_CHAR(created_at, 'Mon YYYY') AS label,
        TO_CHAR(created_at, 'YYYY-MM') AS sort_key,
        COALESCE(SUM(CASE WHEN status = 'completed' THEN amount ELSE 0 END), 0) AS revenue,
        COUNT(*) AS transactions
       FROM payments
       WHERE created_at BETWEEN ? AND ?
       GROUP BY sort_key, label
       ORDER BY sort_key ASC`,
      [startStr, endStr]
    );

    // 6. User Growth (by month)
    const userGrowth = await safeQuery(
      `SELECT
        TO_CHAR(created_at, 'Mon YYYY') AS label,
        TO_CHAR(created_at, 'YYYY-MM') AS sort_key,
        COUNT(*) AS count
       FROM users
       WHERE created_at BETWEEN ? AND ?
       GROUP BY sort_key, label
       ORDER BY sort_key ASC`,
      [startStr, endStr]
    );

    // 7. Bookings by Service & Most Requested Services
    const bookingsByService = await safeQuery(
      `SELECT s.name AS name, COUNT(b.id) AS count
       FROM bookings b
       JOIN jobs j ON b.job_id = j.id
       JOIN services s ON j.service_id = s.id
       WHERE b.created_at BETWEEN ? AND ?
       GROUP BY s.id, s.name
       ORDER BY count DESC`,
      [startStr, endStr]
    );

    const mostRequestedServices = await safeQuery(
      `SELECT s.name AS name, COUNT(j.id) AS count
       FROM jobs j
       JOIN services s ON j.service_id = s.id
       WHERE j.created_at BETWEEN ? AND ?
       GROUP BY s.id, s.name
       ORDER BY count DESC
       LIMIT 6`,
      [startStr, endStr]
    );

    // 8. City-wise Performance (Islamabad vs Rawalpindi)
    const cityPerformance = await safeQuery(
      `SELECT
        j.city AS city,
        COUNT(DISTINCT j.id) AS jobs_count,
        COUNT(DISTINCT b.id) AS bookings_count
       FROM jobs j
       LEFT JOIN bookings b ON b.job_id = j.id
       WHERE j.created_at BETWEEN ? AND ?
       GROUP BY j.city`,
      [startStr, endStr]
    );

    // 9. Employee Attendance Trends
    const attendanceTrends = await safeQuery(
      `SELECT
        TO_CHAR(created_at, 'MM/DD') AS label,
        SUM(CASE WHEN status = 'present' THEN 1 ELSE 0 END) AS present_count,
        SUM(CASE WHEN status = 'absent' THEN 1 ELSE 0 END) AS absent_count,
        SUM(CASE WHEN status = 'late' THEN 1 ELSE 0 END) AS late_count
       FROM attendance
       WHERE created_at BETWEEN ? AND ?
       GROUP BY created_at::date, label
       ORDER BY created_at::date ASC
       LIMIT 14`,
      [startStr, endStr]
    );

    // 10. Top Performing Employees
    const topEmployees = await safeQuery(
      `SELECT
        u.id,
        u.name,
        u.city,
        COUNT(DISTINCT b.id) AS completed_bookings,
        COALESCE(ROUND(AVG(f.rating), 2), 0) AS avg_rating
       FROM users u
       LEFT JOIN bookings b ON b.employee_id = u.id AND b.status IN ('confirmed', 'completed')
       LEFT JOIN feedback f ON f.employee_id = u.id
       WHERE u.role = 'employee'
       GROUP BY u.id, u.name, u.city
       ORDER BY completed_bookings DESC, avg_rating DESC
       LIMIT 5`
    );

    res.json({
      range: { key: range, start: startStr, end: endStr },
      kpis: {
        totalUsers: Number(userSummary?.total_users || 0),
        totalEmployers: Number(userSummary?.total_employers || 0),
        totalEmployees: Number(userSummary?.total_employees || 0),
        activeEmployees: Number(userSummary?.active_employees || 0),
        pendingVerifications: Number(docSummary?.pending || 0),
        totalBookings: Number(bookingSummary?.total_bookings || 0),
        activeBookings: Number(bookingSummary?.active_bookings || 0),
        completedBookings: Number(bookingSummary?.completed_bookings || 0),
        pendingBookings: Number(bookingSummary?.pending_bookings || 0),
        cancelledBookings: Number(bookingSummary?.cancelled_bookings || 0),
        totalRevenue: Number(paymentSummary?.total_revenue || 0),
        platformEarnings: Number(paymentSummary?.platform_earnings || 0),
        pendingPayments: Number(paymentSummary?.pending_payments || 0),
        overduePayments: Number(paymentSummary?.overdue_payments || 0),
      },
      charts: {
        revenueOverview: monthlyRevenue.map((r) => ({ label: r.label, value: Number(r.revenue), transactions: Number(r.transactions) })),
        monthlyRevenue: monthlyRevenue.map((r) => ({ label: r.label, value: Number(r.revenue), transactions: Number(r.transactions) })),
        userGrowth: userGrowth.map((r) => ({ label: r.label, value: Number(r.count) })),
        roleDistribution: [
          { name: "Employers", count: Number(userSummary?.total_employers || 0), color: "#00796b" },
          { name: "Employees", count: Number(userSummary?.total_employees || 0), color: "#3b82f6" },
        ],
        bookingsByService: bookingsByService.map((r) => ({ name: r.name, count: Number(r.count) })),
        bookingLifecycle: [
          { name: "Active", count: Number(bookingSummary?.active_bookings || 0), color: "#00796b" },
          { name: "Completed", count: Number(bookingSummary?.completed_bookings || 0), color: "#10b981" },
          { name: "Pending", count: Number(bookingSummary?.pending_bookings || 0), color: "#f59e0b" },
          { name: "Cancelled", count: Number(bookingSummary?.cancelled_bookings || 0), color: "#ef4444" },
        ],
        cityPerformance: cityPerformance.map((r) => ({
          city: r.city,
          jobs: Number(r.jobs_count),
          bookings: Number(r.bookings_count),
        })),
        paymentStatus: [
          { name: "Paid", count: Number(paymentSummary?.paid_count || 0), amount: Number(paymentSummary?.total_revenue || 0), color: "#10b981" },
          { name: "Pending", count: Number(paymentSummary?.pending_count || 0), amount: Number(paymentSummary?.pending_payments || 0), color: "#f59e0b" },
          { name: "Overdue", count: Number(paymentSummary?.overdue_count || 0), amount: Number(paymentSummary?.overdue_payments || 0), color: "#ef4444" },
        ],
        attendanceTrends: attendanceTrends.map((r) => ({
          label: r.label,
          present: Number(r.present_count),
          absent: Number(r.absent_count),
          late: Number(r.late_count),
        })),
        verificationAnalytics: [
          { name: "Approved", count: Number(docSummary?.approved || 0), color: "#10b981" },
          { name: "Pending", count: Number(docSummary?.pending || 0), color: "#f59e0b" },
          { name: "Rejected", count: Number(docSummary?.rejected || 0), color: "#ef4444" },
        ],
        mostRequestedServices: mostRequestedServices.map((r) => ({ name: r.name, count: Number(r.count) })),
        topEmployees: topEmployees.map((r) => ({
          id: r.id,
          name: r.name,
          city: r.city,
          bookings: Number(r.completed_bookings),
          rating: Number(r.avg_rating),
        })),
      },
    });
  } catch (err) {
    console.error("getDashboardAnalytics error:", err);
    res.status(500).json({ message: "Database error loading analytics.", detail: err.message });
  }
};

module.exports = { getDashboardAnalytics };
