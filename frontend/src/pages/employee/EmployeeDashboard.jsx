// frontend/src/pages/employee/EmployeeDashboard.jsx
// Live PostgreSQL-backed Employee Portal Dashboard
import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { portalApi } from "../../services/portalApi";
import { extractApiError } from "../../services/adminApi";
import { StatusBadge, LoadingState, ErrorState } from "../../components/admin/ui";
import {
  FiBriefcase,
  FiClock,
  FiDollarSign,
  FiStar,
  FiShield,
  FiArrowRight,
  FiRefreshCw,
  FiFileText,
  FiSend,
} from "react-icons/fi";
import "../../styles/dashboard.css";
import "../../styles/admin.css";

export default function EmployeeDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await portalApi.getEmployeeOverview();
      setStats(res.stats || {});
    } catch (err) {
      setError(extractApiError(err, "Unable to load employee dashboard."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const s = stats || {};
  const kpis = [
    { label: "Active Assigned Jobs", value: s.activeJobs ?? 0, icon: FiBriefcase, color: "#00796b", bg: "#e0f2f1" },
    { label: "Present Days Logged", value: s.presentDays ?? 0, icon: FiClock, color: "#2563eb", bg: "#dbeafe" },
    { label: "Total Earned", value: `Rs. ${Number(s.totalEarned || 0).toLocaleString()}`, icon: FiDollarSign, color: "#15803d", bg: "#dcfce7" },
    { label: "Average Rating", value: `${Number(s.avgRating || 0).toFixed(1)} ★`, icon: FiStar, color: "#b45309", bg: "#fef3c7" },
  ];

  return (
    <div className="dashboard-content">
      <div className="adm-page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1 className="adm-page-title">Welcome back, {user?.name || "Staff Member"}</h1>
          <p className="adm-page-subtitle">
            Track your assigned household jobs, mark daily attendance, manage leave requests, and monitor payouts.
          </p>
        </div>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" }}>
          {s.cnicVerified && (
            <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "12.5px" }}>
              <FiShield style={{ color: "#00796b" }} /> CNIC: <StatusBadge status={s.cnicVerified} />
            </span>
          )}
          <button type="button" className="adm-btn adm-btn-secondary" onClick={load}><FiRefreshCw /> Refresh</button>
          <button type="button" className="adm-btn adm-btn-primary" onClick={() => navigate("/employee/attendance")}>
            <FiClock /> Mark Attendance
          </button>
        </div>
      </div>

      {loading ? (
        <div className="adm-card"><LoadingState message="Loading your staff dashboard..." /></div>
      ) : error ? (
        <div className="adm-card"><ErrorState message={error} onRetry={load} /></div>
      ) : (
        <>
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

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "14px" }}>
            {[
              { label: "My Assigned Jobs", sub: `${s.totalJobs || 0} total placements`, path: "/employee/my-jobs", icon: FiBriefcase },
              { label: "Daily Attendance", sub: "Check in & view history", path: "/employee/attendance", icon: FiClock },
              { label: "Request Leave", sub: "Submit leave for approval", path: "/employee/leave-request", icon: FiSend },
              { label: "CNIC & Documents", sub: "Upload for verification", path: "/employee/documents", icon: FiFileText },
              { label: "Earnings & Payouts", sub: `Pending: Rs. ${Number(s.pendingEarnings || 0).toLocaleString()}`, path: "/employee/payment-history", icon: FiDollarSign },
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
        </>
      )}
    </div>
  );
}
