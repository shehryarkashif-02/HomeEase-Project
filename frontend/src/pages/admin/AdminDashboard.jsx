// frontend/src/pages/admin/AdminDashboard.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { initialProviders, initialBookings } from "../../data/mockData";
import {
  FiUsers,
  FiFileText,
  FiCheckSquare,
  FiArrowRight,
  FiDollarSign,
  FiActivity,
  FiPieChart,
  FiShield
} from "react-icons/fi";
import "../../styles/dashboard.css";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const adminMetrics = [
    { title: "Platform GMV", value: "Rs. 1.45M", trend: "+18.4% MoM", icon: <FiDollarSign />, color: "#00796b", bg: "#e0f2f1" },
    { title: "Registered Users", value: "1,248 Users", trend: "850 Staff, 398 Employers", icon: <FiUsers />, color: "#3b82f6", bg: "#dbeafe" },
    { title: "Pending CNIC Audit", value: "4 Files", trend: "High Priority", icon: <FiFileText />, color: "#b45309", bg: "#fef3c7" },
    { title: "Active Monthly Contracts", value: `${initialBookings.length} Active`, trend: "100% Verified Staff", icon: <FiCheckSquare />, color: "#15803d", bg: "#dcfce7" }
  ];

  return (
    <div className="dashboard-content">
      <div className="dash-card-header">
        <div>
          <h2>System Administration & Platform Analytics</h2>
          <p style={{ color: "#64748b", fontSize: "14px" }}>Platform metrics, user audit queues, and digital verification management.</p>
        </div>
      </div>

      <div className="metrics-grid">
        {adminMetrics.map((m, idx) => (
          <div key={idx} className="metric-card-modern">
            <div className="mc-icon" style={{ backgroundColor: m.bg, color: m.color }}>
              {m.icon}
            </div>
            <div style={{ flex: 1 }}>
              <span className="mc-title">{m.title}</span>
              <h3 className="mc-val">{m.value}</h3>
              <span style={{ fontSize: "11px", fontWeight: 600, color: m.color, marginTop: "2px", display: "block" }}>
                {m.trend}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="dash-card">
        <div className="dash-card-header">
          <h3>Registered Service Providers</h3>
          <button className="text-link-btn" onClick={() => navigate("/admin/users")}>
            Manage All Users <FiArrowRight />
          </button>
        </div>

        <div className="table-responsive">
          <table className="he-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Service</th>
                <th>City</th>
                <th>CNIC Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {initialProviders.map((p) => (
                <tr key={p.id}>
                  <td><strong>#{p.id}</strong></td>
                  <td>{p.name}</td>
                  <td>{p.service}</td>
                  <td>{p.city}</td>
                  <td><span className="he-badge he-badge-success">VERIFIED</span></td>
                  <td>
                    <button className="he-btn he-btn-outline" style={{ padding: "4px 10px", fontSize: "12px" }} onClick={() => navigate("/admin/verify-cnic")}>
                      Audit CNIC
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
