// frontend/src/pages/employer/EmployerDashboard.jsx
// Live PostgreSQL-backed Employer Dashboard
import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { portalApi } from "../../services/portalApi";
import { extractApiError } from "../../services/adminApi";
import { StatusBadge, LoadingState, EmptyState, ErrorState } from "../../components/admin/ui";
import {
  FiUsers,
  FiCalendar,
  FiDollarSign,
  FiClock,
  FiPlusCircle,
  FiArrowRight,
  FiRefreshCw,
  FiCheckSquare,
  FiCreditCard,
} from "react-icons/fi";
import "../../styles/dashboard.css";
import "../../styles/admin.css";

export default function EmployerDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await portalApi.getEmployerOverview();
      setData(res);
    } catch (err) {
      setError(extractApiError(err, "Unable to load employer overview."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const s = data?.stats || {};
  const recentBookings = data?.recentBookings || [];

  const kpis = [
    { label: "Active Staff Hires", value: s.activeHires ?? 0, icon: FiUsers, color: "#00796b", bg: "#e0f2f1" },
    { label: "Total Bookings", value: s.totalBookings ?? 0, icon: FiCalendar, color: "#2563eb", bg: "#dbeafe" },
    { label: "Total Paid", value: `Rs. ${Number(s.totalSpent || 0).toLocaleString()}`, icon: FiDollarSign, color: "#15803d", bg: "#dcfce7" },
    { label: "Pending Dues", value: `Rs. ${Number(s.pendingDues || 0).toLocaleString()}`, icon: FiClock, color: "#b45309", bg: "#fef3c7" },
  ];

  return (
    <div className="dashboard-content">
      {/* Clean SaaS Header */}
      <div className="adm-page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1 className="adm-page-title">Welcome back, {user?.name || "Employer"}</h1>
          <p className="adm-page-subtitle">
            Manage your hired household staff, bookings, shift attendance, and monthly payments.
          </p>
        </div>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          <button type="button" className="adm-btn adm-btn-secondary" onClick={load}>
            <FiRefreshCw /> Refresh
          </button>
          <button type="button" className="adm-btn adm-btn-primary" onClick={() => navigate("/employer/hire")}>
            <FiPlusCircle /> Hire Staff
          </button>
        </div>
      </div>

      {loading ? (
        <div className="adm-card"><LoadingState message="Loading your household dashboard..." /></div>
      ) : error ? (
        <div className="adm-card"><ErrorState message={error} onRetry={load} /></div>
      ) : (
        <>
          {/* 4 Live KPI Cards */}
          <div className="metrics-grid">
            {kpis.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="metric-card-modern">
                  <div className="mc-icon" style={{ backgroundColor: item.bg, color: item.color }}>
                    <Icon />
                  </div>
                  <div>
                    <span className="mc-title">{item.label}</span>
                    <strong className="mc-val">{item.value}</strong>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Actions */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "14px" }}>
            {[
              { label: "Browse & Hire Staff", sub: "Find CNIC-verified helpers", path: "/employer/hire", icon: FiPlusCircle },
              { label: "View My Bookings", sub: "Active & past hires", path: "/employer/bookings", icon: FiCalendar },
              { label: "Staff Attendance", sub: "Daily check-in logs", path: "/employer/attendance", icon: FiCheckSquare },
              { label: "Payments & Payroll", sub: "Invoices & receipts", path: "/employer/payments", icon: FiCreditCard },
            ].map((act) => {
              const Icon = act.icon;
              return (
                <button
                  key={act.path}
                  type="button"
                  className="adm-card"
                  style={{ padding: "16px 18px", display: "flex", alignItems: "center", justifyContent: "space-between", textAlign: "left", cursor: "pointer" }}
                  onClick={() => navigate(act.path)}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <Icon style={{ color: "#00796b", fontSize: "20px" }} />
                    <div>
                      <strong style={{ display: "block", fontSize: "14px", color: "#0f172a" }}>{act.label}</strong>
                      <span style={{ fontSize: "12px", color: "#64748b" }}>{act.sub}</span>
                    </div>
                  </div>
                  <FiArrowRight style={{ color: "#94a3b8" }} />
                </button>
              );
            })}
          </div>

          {/* Recent Bookings Table */}
          <div className="dash-card">
            <div className="dash-card-header">
              <h3>Recent Hires &amp; Bookings</h3>
              <button type="button" className="text-link-btn" onClick={() => navigate("/employer/bookings")}>
                View All <FiArrowRight />
              </button>
            </div>

            {recentBookings.length === 0 ? (
              <EmptyState
                title="No bookings yet"
                description="Browse verified maids, chefs, drivers, and security guards to make your first hire."
                actionLabel="Hire Staff Now"
                onAction={() => navigate("/employer/hire")}
              />
            ) : (
              <div className="table-responsive">
                <table className="he-table">
                  <thead>
                    <tr>
                      <th>Booking</th>
                      <th>Staff Member</th>
                      <th>Service</th>
                      <th>City</th>
                      <th>Status</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentBookings.map((b) => (
                      <tr key={b.id}>
                        <td><strong>#{b.id}</strong></td>
                        <td>
                          <strong>{b.employee_name}</strong>
                          <div style={{ fontSize: "12px", color: "#64748b" }}>{b.employee_phone || "—"}</div>
                        </td>
                        <td>{b.service_name}</td>
                        <td>{b.city}</td>
                        <td><StatusBadge status={b.status} /></td>
                        <td>{b.created_at ? new Date(b.created_at).toLocaleDateString() : "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
