// frontend/src/pages/admin/AdminDashboard.jsx
// Phase 3: Real-Data Executive Admin Dashboard (14 KPIs + 12 SVG Charts + Date Filters)
import React, { useState, useEffect, useCallback } from "react";
import { adminApi, extractApiError } from "../../services/adminApi";
import { LoadingState, ErrorState } from "../../components/admin/ui";
import {
  AreaLineChart,
  RevenueBarChart,
  ServicePieChart,
  HorizontalRankingChart,
} from "../../components/admin/AdminCharts";
import {
  FiUsers,
  FiBriefcase,
  FiUserCheck,
  FiActivity,
  FiShield,
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiXCircle,
  FiDollarSign,
  FiTrendingUp,
  FiAlertTriangle,
  FiRefreshCw,
} from "react-icons/fi";

const DATE_RANGES = [
  { key: "today", label: "Today" },
  { key: "7d", label: "Last 7 Days" },
  { key: "30d", label: "Last 30 Days" },
  { key: "90d", label: "Last 90 Days" },
  { key: "year", label: "This Year" },
  { key: "custom", label: "Custom" },
];

export default function AdminDashboard() {
  const [range, setRange] = useState("30d");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadAnalytics = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = { range };
      if (range === "custom" && startDate && endDate) {
        params.startDate = startDate;
        params.endDate = endDate;
      }
      const res = await adminApi.getAnalytics(params);
      setData(res);
    } catch (err) {
      setError(extractApiError(err, "Unable to fetch live dashboard analytics from the database."));
    } finally {
      setLoading(false);
    }
  }, [range, startDate, endDate]);

  useEffect(() => {
    if (range !== "custom" || (startDate && endDate)) {
      loadAnalytics();
    }
  }, [loadAnalytics, range, startDate, endDate]);

  const k = data?.kpis || {};
  const c = data?.charts || {};

  const kpiCards = [
    { label: "Total Users", value: k.totalUsers ?? 0, icon: FiUsers, color: "#0f172a" },
    { label: "Total Employers", value: k.totalEmployers ?? 0, icon: FiBriefcase, color: "#00796b" },
    { label: "Total Employees", value: k.totalEmployees ?? 0, icon: FiUserCheck, color: "#2563eb" },
    { label: "Active Employees", value: k.activeEmployees ?? 0, icon: FiActivity, color: "#15803d" },
    { label: "Pending Verifications", value: k.pendingVerifications ?? 0, icon: FiShield, color: "#b45309" },
    { label: "Total Bookings", value: k.totalBookings ?? 0, icon: FiCalendar, color: "#0f172a" },
    { label: "Active Bookings", value: k.activeBookings ?? 0, icon: FiActivity, color: "#00796b" },
    { label: "Completed Bookings", value: k.completedBookings ?? 0, icon: FiCheckCircle, color: "#15803d" },
    { label: "Pending Bookings", value: k.pendingBookings ?? 0, icon: FiClock, color: "#b45309" },
    { label: "Cancelled Bookings", value: k.cancelledBookings ?? 0, icon: FiXCircle, color: "#dc2626" },
    { label: "Total Revenue", value: `Rs. ${Number(k.totalRevenue || 0).toLocaleString()}`, icon: FiDollarSign, color: "#00796b" },
    { label: "Platform Earnings", value: `Rs. ${Number(k.platformEarnings || 0).toLocaleString()}`, icon: FiTrendingUp, color: "#15803d" },
    { label: "Pending Payments", value: `Rs. ${Number(k.pendingPayments || 0).toLocaleString()}`, icon: FiClock, color: "#b45309" },
    { label: "Overdue Payments", value: `Rs. ${Number(k.overduePayments || 0).toLocaleString()}`, icon: FiAlertTriangle, color: "#dc2626" },
  ];

  return (
    <div>
      {/* Header + Date Range Controls */}
      <div className="adm-page-header">
        <div>
          <h1 className="adm-page-title">Executive Operations Dashboard</h1>
          <p className="adm-page-subtitle">
            Live database-backed KPIs, financial trends, workforce attendance, and verification analytics.
          </p>
        </div>

        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" }}>
          <div style={{ display: "flex", gap: "4px", padding: "4px", borderRadius: "10px", background: "var(--adm-surface)", border: "1px solid var(--adm-border)", flexWrap: "wrap" }}>
            {DATE_RANGES.map((r) => (
              <button
                key={r.key}
                type="button"
                className={`adm-btn ${range === r.key ? "adm-btn-primary" : "adm-btn-secondary"}`}
                style={{ padding: "6px 11px", fontSize: "12px", border: "none" }}
                onClick={() => setRange(r.key)}
              >
                {r.label}
              </button>
            ))}
          </div>

          {range === "custom" && (
            <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
              <input type="date" className="adm-input" style={{ width: "140px", padding: "6px 8px" }} value={startDate} onChange={(e) => setStartDate(e.target.value)} />
              <span style={{ fontSize: "12px", color: "var(--adm-text-muted)" }}>to</span>
              <input type="date" className="adm-input" style={{ width: "140px", padding: "6px 8px" }} value={endDate} onChange={(e) => setEndDate(e.target.value)} />
            </div>
          )}

          <button type="button" className="adm-btn adm-btn-secondary" onClick={loadAnalytics}>
            <FiRefreshCw /> Refresh
          </button>
        </div>
      </div>

      {loading ? (
        <div className="adm-card">
          <LoadingState message="Loading live analytics from MySQL..." />
        </div>
      ) : error ? (
        <div className="adm-card">
          <ErrorState
            title="Live Analytics Unavailable"
            message={error}
            onRetry={loadAnalytics}
          />
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {/* 14 Live KPI Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(195px, 1fr))", gap: "14px" }}>
            {kpiCards.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="adm-card" style={{ padding: "16px 18px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontSize: "12px", fontWeight: 600, color: "var(--adm-text-muted)" }}>{item.label}</span>
                    <Icon style={{ color: item.color, fontSize: "16px" }} />
                  </div>
                  <strong style={{ fontSize: "20px", fontWeight: 700, color: "var(--adm-text)" }}>{item.value}</strong>
                </div>
              );
            })}
          </div>

          {/* Charts Grid — All 12 Required Visualizations */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))", gap: "18px" }}>
            <ChartCard title="1. Revenue Overview" subtitle="Completed revenue trend">
              <AreaLineChart data={c.revenueOverview} color="#00796b" valuePrefix="Rs. " />
            </ChartCard>

            <ChartCard title="2. Monthly Revenue" subtitle="Monthly completed payments">
              <RevenueBarChart data={c.monthlyRevenue} valuePrefix="Rs. " />
            </ChartCard>

            <ChartCard title="3. User Growth" subtitle="New registrations over time">
              <AreaLineChart data={c.userGrowth} color="#2563eb" valueSuffix=" users" />
            </ChartCard>

            <ChartCard title="4. Employer vs Employee Distribution" subtitle="Registered platform roles">
              <ServicePieChart data={c.roleDistribution} centerLabel="Users" />
            </ChartCard>

            <ChartCard title="5. Bookings by Service" subtitle="Distribution across service categories">
              <ServicePieChart data={c.bookingsByService} centerLabel="Bookings" />
            </ChartCard>

            <ChartCard title="6. Booking Lifecycle" subtitle="Active, completed, pending & cancelled">
              <ServicePieChart data={c.bookingLifecycle} centerLabel="Lifecycle" />
            </ChartCard>

            <ChartCard title="7. City-Wise Performance" subtitle="Islamabad vs Rawalpindi bookings">
              <RevenueBarChart
                data={(c.cityPerformance || []).map((x) => ({ label: x.city, value: x.bookings }))}
                valuePrefix=""
              />
            </ChartCard>

            <ChartCard title="8. Payment Status" subtitle="Paid, pending & overdue counts">
              <ServicePieChart data={c.paymentStatus} centerLabel="Invoices" />
            </ChartCard>

            <ChartCard title="9. Employee Attendance Trends" subtitle="Daily present records">
              <AreaLineChart
                data={(c.attendanceTrends || []).map((x) => ({ label: x.label, value: x.present }))}
                color="#10b981"
                valueSuffix=" present"
              />
            </ChartCard>

            <ChartCard title="10. Verification Analytics" subtitle="Approved, pending & rejected documents">
              <ServicePieChart data={c.verificationAnalytics} centerLabel="Documents" />
            </ChartCard>

            <ChartCard title="11. Most Requested Services" subtitle="Ranked by job requests">
              <HorizontalRankingChart
                data={(c.mostRequestedServices || []).map((x) => ({ label: x.name, value: x.count }))}
                valueLabel="requests"
              />
            </ChartCard>

            <ChartCard title="12. Top Performing Employees" subtitle="Ranked by completed bookings & rating">
              <HorizontalRankingChart
                data={(c.topEmployees || []).map((x) => ({
                  label: x.name,
                  sub: `${x.city || ""} • ${x.rating}★`,
                  value: x.bookings,
                }))}
                valueLabel="bookings"
              />
            </ChartCard>
          </div>
        </div>
      )}
    </div>
  );
}

function ChartCard({ title, subtitle, children }) {
  return (
    <div className="adm-card" style={{ padding: "20px" }}>
      <div style={{ marginBottom: "14px" }}>
        <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 700, color: "var(--adm-text)" }}>{title}</h3>
        <p style={{ margin: "2px 0 0 0", fontSize: "12px", color: "var(--adm-text-muted)" }}>{subtitle}</p>
      </div>
      {children}
    </div>
  );
}
