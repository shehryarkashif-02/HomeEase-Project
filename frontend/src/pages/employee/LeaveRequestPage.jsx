// frontend/src/pages/employee/LeaveRequestPage.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useToast } from "../../context/ToastContext";
import {
  FiCalendar,
  FiSend,
  FiFileText,
  FiCheckCircle,
  FiClock,
  FiAlertCircle,
  FiPlusCircle,
  FiEye,
  FiX
} from "react-icons/fi";
import "../../styles/dashboard.css";

export default function LeaveRequestPage() {
  const { showToast } = useToast();
  const [form, setForm] = useState({ startDate: "", endDate: "", reason: "Personal", notes: "" });
  const [selectedLeave, setSelectedLeave] = useState(null);

  const [leaveHistory, setLeaveHistory] = useState([
    {
      id: "LV-892",
      requestDate: "2026-08-25",
      startDate: "2026-08-26",
      endDate: "2026-08-26",
      duration: "1 Day",
      reason: "Medical / Illness",
      notes: "Doctor appointment for dental checkup.",
      status: "Approved",
      employerNote: "Approved by Ahmed Ali"
    },
    {
      id: "LV-764",
      requestDate: "2026-07-10",
      startDate: "2026-07-12",
      endDate: "2026-07-14",
      duration: "3 Days",
      reason: "Family Function",
      notes: "Attending cousin's wedding in Lahore.",
      status: "Approved",
      employerNote: "Approved by Ahmed Ali"
    },
    {
      id: "LV-901",
      requestDate: "2026-08-30",
      startDate: "2026-09-02",
      endDate: "2026-09-03",
      duration: "2 Days",
      reason: "Personal Emergency",
      notes: "Urgent household repair at home.",
      status: "Pending",
      employerNote: "Awaiting employer review"
    }
  ]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newLeave = {
      id: `LV-${Math.floor(100 + Math.random() * 900)}`,
      requestDate: new Date().toISOString().split("T")[0],
      startDate: form.startDate,
      endDate: form.endDate,
      duration: "1-2 Days",
      reason: form.reason,
      notes: form.notes || "No notes provided.",
      status: "Pending",
      employerNote: "Awaiting employer review"
    };

    setLeaveHistory([newLeave, ...leaveHistory]);
    showToast("Leave application submitted to employer for approval!", "success");
    setForm({ startDate: "", endDate: "", reason: "Personal", notes: "" });
  };

  return (
    <div className="dashboard-content">
      {/* Banner */}
      <motion.div
        className="dash-welcome-banner"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div>
          <h2>Employee Leave Portal & History</h2>
          <p>Submit planned leave applications, track employer approval statuses, and review your annual leave balance.</p>
        </div>
      </motion.div>

      {/* Leave Balance Metrics Grid */}
      <div className="metrics-grid">
        <div className="metric-card-modern">
          <div className="mc-icon" style={{ backgroundColor: "#e0f2f1", color: "#00796b" }}><FiCalendar /></div>
          <div><span className="mc-title">Annual Leave Allowance</span><h3 className="mc-val">14 Days</h3></div>
        </div>
        <div className="metric-card-modern">
          <div className="mc-icon" style={{ backgroundColor: "#dcfce7", color: "#15803d" }}><FiCheckCircle /></div>
          <div><span className="mc-title">Leaves Approved YTD</span><h3 className="mc-val">4 Days</h3></div>
        </div>
        <div className="metric-card-modern">
          <div className="mc-icon" style={{ backgroundColor: "#dbeafe", color: "#1d4ed8" }}><FiClock /></div>
          <div><span className="mc-title">Remaining Balance</span><h3 className="mc-val">10 Days</h3></div>
        </div>
        <div className="metric-card-modern">
          <div className="mc-icon" style={{ backgroundColor: "#fef3c7", color: "#b45309" }}><FiAlertCircle /></div>
          <div><span className="mc-title">Pending Approvals</span><h3 className="mc-val">1 Request</h3></div>
        </div>
      </div>

      {/* Main Grid: Leave Form & Leave History Table */}
      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1.8fr", gap: "24px" }}>
        {/* Left Column: Submit New Leave Application Form */}
        <div className="dash-card">
          <div className="dash-card-header">
            <h3><FiPlusCircle style={{ color: "#00796b" }} /> Submit Leave Application</h3>
          </div>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <div className="auth-input-group">
                <label>Start Date</label>
                <input type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} required className="select-field" />
              </div>

              <div className="auth-input-group">
                <label>End Date</label>
                <input type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} required className="select-field" />
              </div>
            </div>

            <div className="auth-input-group">
              <label>Reason Category</label>
              <select value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} className="select-field">
                <option value="Personal">Personal Emergency</option>
                <option value="Medical">Medical / Illness</option>
                <option value="Family">Family Function</option>
                <option value="Annual">Annual Paid Leave</option>
              </select>
            </div>

            <div className="auth-input-group">
              <label>Reason Details / Notes</label>
              <textarea
                rows="3"
                placeholder="Explain the reason for your leave request..."
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="select-field"
              />
            </div>

            <button type="submit" className="he-btn he-btn-primary" style={{ marginTop: "6px" }}>
              <FiSend /> Send Application To Employer
            </button>
          </form>
        </div>

        {/* Right Column: Leave Application History Table */}
        <div className="dash-card">
          <div className="dash-card-header">
            <h3><FiFileText style={{ color: "#3b82f6" }} /> Leave History & Statuses</h3>
          </div>

          <div className="table-responsive">
            <table className="he-table">
              <thead>
                <tr>
                  <th>Request ID</th>
                  <th>Dates & Duration</th>
                  <th>Reason Category</th>
                  <th>Approval Status</th>
                  <th>Audit</th>
                </tr>
              </thead>
              <tbody>
                {leaveHistory.map((item) => (
                  <tr key={item.id}>
                    <td><strong>{item.id}</strong><span style={{ fontSize: "11px", color: "#64748b", display: "block" }}>Applied: {item.requestDate}</span></td>
                    <td>
                      <strong>{item.startDate}</strong>
                      <span style={{ fontSize: "12px", color: "#64748b", display: "block" }}>to {item.endDate} ({item.duration})</span>
                    </td>
                    <td><span className="he-badge he-badge-info">{item.reason}</span></td>
                    <td>
                      <span className={`he-badge ${
                        item.status === "Approved" ? "he-badge-success" :
                        item.status === "Pending" ? "he-badge-warning" : "he-badge-danger"
                      }`}>
                        {item.status.toUpperCase()}
                      </span>
                    </td>
                    <td>
                      <button className="he-btn he-btn-outline" style={{ padding: "4px 10px", fontSize: "12px" }} onClick={() => setSelectedLeave(item)}>
                        <FiEye /> View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Leave Application Detail Modal */}
      {selectedLeave && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <h3 style={{ fontSize: "20px", fontWeight: 700 }}>Leave Application Details ({selectedLeave.id})</h3>
              <FiX style={{ cursor: "pointer", fontSize: "20px" }} onClick={() => setSelectedLeave(null)} />
            </div>

            <div style={{ background: "#f8fafc", padding: "20px", borderRadius: "16px", marginBottom: "20px", fontSize: "14px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <p><strong>Request ID:</strong> {selectedLeave.id}</p>
              <p><strong>Application Date:</strong> {selectedLeave.requestDate}</p>
              <p><strong>Leave Dates:</strong> {selectedLeave.startDate} to {selectedLeave.endDate} ({selectedLeave.duration})</p>
              <p><strong>Reason Category:</strong> {selectedLeave.reason}</p>
              <p><strong>Employee Notes:</strong> <em>"{selectedLeave.notes}"</em></p>
              <p><strong>Current Status:</strong> <span className={`he-badge ${selectedLeave.status === "Approved" ? "he-badge-success" : "he-badge-warning"}`}>{selectedLeave.status.toUpperCase()}</span></p>
              <p><strong>Employer Feedback:</strong> {selectedLeave.employerNote}</p>
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <button className="he-btn he-btn-primary" onClick={() => setSelectedLeave(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
