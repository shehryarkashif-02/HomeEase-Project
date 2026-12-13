// frontend/src/pages/employee/MarkAttendance.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "../../context/ToastContext";
import {
  FiClock,
  FiCheckCircle,
  FiXCircle,
  FiMapPin,
  FiShield,
  FiCalendar,
  FiTrendingUp,
  FiFileText,
  FiAward,
  FiCheck,
  FiX,
  FiInfo
} from "react-icons/fi";
import "../../styles/dashboard.css";

export default function MarkAttendance() {
  const { showToast } = useToast();
  const [checkedIn, setCheckedIn] = useState(false);
  const [checkInTime, setCheckInTime] = useState(null);
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());
  const [shiftNote, setShiftNote] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("August 2026");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedAuditLog, setSelectedAuditLog] = useState(null);

  // Live Digital Clock Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const attendanceLogs = [
    { id: 1, date: "2026-08-30", day: "Sunday", checkIn: "08:55 AM", checkOut: "05:05 PM", duration: "8 hrs 10 mins", punctuality: "On-Time", location: "F-7/2, Sector F-7, Islamabad", status: "Present", task: "Completed deep living room cleaning & laundry." },
    { id: 2, date: "2026-08-29", day: "Saturday", checkIn: "09:12 AM", checkOut: "05:15 PM", duration: "8 hrs 03 mins", punctuality: "12m Late", location: "F-7/2, Sector F-7, Islamabad", status: "Late", task: "Kitchen deep clean & lunch prep." },
    { id: 3, date: "2026-08-28", day: "Friday", checkIn: "08:50 AM", checkOut: "05:00 PM", duration: "8 hrs 10 mins", punctuality: "On-Time", location: "F-7/2, Sector F-7, Islamabad", status: "Present", task: "Full house vacuuming & dish washing." },
    { id: 4, date: "2026-08-27", day: "Thursday", checkIn: "08:58 AM", checkOut: "05:02 PM", duration: "8 hrs 04 mins", punctuality: "On-Time", location: "F-7/2, Sector F-7, Islamabad", status: "Present", task: "Ironing & bedroom organization." },
    { id: 5, date: "2026-08-26", day: "Wednesday", checkIn: "-", checkOut: "-", duration: "0 hrs", punctuality: "Approved Leave", location: "F-7/2, Sector F-7, Islamabad", status: "Leave", task: "Pre-approved medical leave." }
  ];

  const filteredLogs = statusFilter === "All"
    ? attendanceLogs
    : attendanceLogs.filter(l => l.status === statusFilter);

  const handleCheckIn = () => {
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setCheckInTime(now);
    setCheckedIn(true);
    showToast(`Checked in successfully at ${now}! GPS Location Verified.`, "success");
  };

  const handleCheckOut = () => {
    setCheckedIn(false);
    showToast(`Shift completed! Work hours logged.`, "info");
    setShiftNote("");
  };

  return (
    <div className="dashboard-content">
      {/* Top Banner with Digital Clock */}
      <motion.div
        className="dash-welcome-banner"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div>
          <span className="he-badge he-badge-primary" style={{ marginBottom: "8px", background: "rgba(255,255,255,0.2)", color: "#ffffff" }}>
            <FiClock /> Live Attendance Hub
          </span>
          <h2>Shift Attendance & Verification</h2>
          <p>Mark daily shift check-in/out timestamps with verified GPS geofencing.</p>
        </div>
        <div style={{ background: "rgba(255,255,255,0.15)", padding: "12px 24px", borderRadius: "16px", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.2)", textAlign: "center" }}>
          <span style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", color: "#cbd5e1", display: "block" }}>Current Islamabad Time</span>
          <strong style={{ fontSize: "22px", color: "#ffffff", fontFamily: "monospace" }}>{currentTime}</strong>
        </div>
      </motion.div>

      {/* Main Check-In Control Stage */}
      <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: "24px" }}>
        {/* Left: Check-In Visualizer Card */}
        <div className="dash-card" style={{ padding: "36px 28px", textAlign: "center", position: "relative", overflow: "hidden" }}>
          <div style={{ width: "96px", height: "96px", borderRadius: "50%", background: checkedIn ? "#dcfce7" : "#e0f2f1", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px auto", boxShadow: checkedIn ? "0 0 30px rgba(34, 197, 94, 0.4)" : "0 0 30px rgba(0, 121, 107, 0.2)" }}>
            <FiClock style={{ fontSize: "44px", color: checkedIn ? "#15803d" : "#00796b" }} />
          </div>

          <h3 style={{ fontSize: "24px", fontWeight: 800, color: "#0f172a", marginBottom: "6px" }}>
            {checkedIn ? "Active Shift In-Progress" : "Ready For Daily Shift"}
          </h3>
          <p style={{ color: "#64748b", fontSize: "14px", marginBottom: "18px" }}>
            Employer: <strong>Ahmed Ali</strong> • Scheduled Shift: <strong>09:00 AM - 05:00 PM</strong>
          </p>

          <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", padding: "10px 18px", borderRadius: "30px", display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "#00796b", fontWeight: 600, marginBottom: "28px" }}>
            <FiMapPin style={{ color: "#22c55e" }} /> GPS Verified Location: Sector F-7/2, Islamabad
          </div>

          {checkedIn ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} style={{ maxWidth: "420px", margin: "0 auto" }}>
              <div style={{ background: "#dcfce7", color: "#15803d", padding: "14px", borderRadius: "14px", fontWeight: 700, fontSize: "16px", marginBottom: "20px" }}>
                ✓ Shift Checked In at: {checkInTime}
              </div>

              <div className="auth-input-group" style={{ marginBottom: "20px", textAlign: "left" }}>
                <label>Completed Shift Tasks & Notes</label>
                <textarea
                  rows="3"
                  placeholder="e.g. Cleaned kitchen, vacuumed carpets, ironed clothes..."
                  value={shiftNote}
                  onChange={(e) => setShiftNote(e.target.value)}
                  className="select-field"
                />
              </div>

              <button className="he-btn he-btn-danger" style={{ width: "100%", padding: "14px", fontSize: "16px" }} onClick={handleCheckOut}>
                <FiXCircle /> Complete & Mark Check-Out
              </button>
            </motion.div>
          ) : (
            <div style={{ maxWidth: "380px", margin: "0 auto" }}>
              <button className="he-btn he-btn-primary" style={{ width: "100%", padding: "16px", fontSize: "16px", borderRadius: "30px" }} onClick={handleCheckIn}>
                <FiCheckCircle /> Mark Shift Check-In Now
              </button>
            </div>
          )}
        </div>

        {/* Right: Attendance Summary Widgets */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div className="metric-card-modern" style={{ padding: "20px" }}>
            <div className="mc-icon" style={{ backgroundColor: "#dcfce7", color: "#15803d" }}><FiCheckCircle /></div>
            <div>
              <span className="mc-title">Shifts Completed</span>
              <h3 className="mc-val">24 Days</h3>
              <span style={{ fontSize: "12px", color: "#15803d", fontWeight: 600 }}>100% Attendance Rate</span>
            </div>
          </div>

          <div className="metric-card-modern" style={{ padding: "20px" }}>
            <div className="mc-icon" style={{ backgroundColor: "#e0f2f1", color: "#00796b" }}><FiTrendingUp /></div>
            <div>
              <span className="mc-title">Shift Punctuality</span>
              <h3 className="mc-val">98.5%</h3>
              <span style={{ fontSize: "12px", color: "#00796b", fontWeight: 600 }}>Top 5% Punctual Helper</span>
            </div>
          </div>

          <div className="metric-card-modern" style={{ padding: "20px" }}>
            <div className="mc-icon" style={{ backgroundColor: "#dbeafe", color: "#1d4ed8" }}><FiClock /></div>
            <div>
              <span className="mc-title">Total Hours Logged</span>
              <h3 className="mc-val">186 Hours</h3>
              <span style={{ fontSize: "12px", color: "#1d4ed8", fontWeight: 600 }}>Verified Shift Hours</span>
            </div>
          </div>
        </div>
      </div>

      {/* Filterable Monthly History Table */}
      <div className="dash-card">
        <div className="dash-card-header">
          <div>
            <h3>Monthly Shift History Log</h3>
            <p style={{ color: "#64748b", fontSize: "13px" }}>Detailed records of arrival time, departure time, and duration.</p>
          </div>

          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="select-field"
              style={{ width: "auto", padding: "8px 16px" }}
            >
              <option value="August 2026">August 2026</option>
              <option value="July 2026">July 2026</option>
              <option value="June 2026">June 2026</option>
            </select>
          </div>
        </div>

        {/* Status Filter Buttons */}
        <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
          {["All", "Present", "Late", "Leave"].map((st) => (
            <button
              key={st}
              className={`he-btn ${statusFilter === st ? "he-btn-primary" : "he-btn-outline"}`}
              style={{ padding: "6px 14px", fontSize: "12px" }}
              onClick={() => setStatusFilter(st)}
            >
              {st.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="table-responsive">
          <table className="he-table">
            <thead>
              <tr>
                <th>Date & Day</th>
                <th>Check-In Time</th>
                <th>Check-Out Time</th>
                <th>Shift Duration</th>
                <th>Punctuality Audit</th>
                <th>GPS Location</th>
                <th>Status</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map((a) => (
                <tr key={a.id}>
                  <td>
                    <strong>{a.date}</strong>
                    <span style={{ fontSize: "12px", color: "#64748b", display: "block" }}>{a.day}</span>
                  </td>
                  <td>
                    <span style={{ color: a.punctuality.includes("Late") ? "#b45309" : "#15803d", fontWeight: 700 }}>
                      <FiClock style={{ verticalAlign: "middle" }} /> {a.checkIn}
                    </span>
                  </td>
                  <td><strong>{a.checkOut}</strong></td>
                  <td><strong>{a.duration}</strong></td>
                  <td>
                    <span style={{ fontSize: "12px", fontWeight: 600, color: a.punctuality === "On-Time" ? "#15803d" : "#b45309" }}>
                      {a.punctuality}
                    </span>
                  </td>
                  <td><FiMapPin style={{ color: "#00796b", verticalAlign: "middle" }} /> {a.location}</td>
                  <td>
                    <span className={`he-badge ${
                      a.status === "Present" ? "he-badge-success" :
                      a.status === "Late" ? "he-badge-warning" : "he-badge-danger"
                    }`}>
                      {a.status.toUpperCase()}
                    </span>
                  </td>
                  <td>
                    <button className="he-btn he-btn-outline" style={{ padding: "4px 10px", fontSize: "12px" }} onClick={() => setSelectedAuditLog(a)}>
                      <FiInfo /> View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Shift Details Modal */}
      {selectedAuditLog && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <h3 style={{ fontSize: "20px", fontWeight: 700 }}>Shift Audit Details</h3>
              <FiX style={{ cursor: "pointer", fontSize: "20px" }} onClick={() => setSelectedAuditLog(null)} />
            </div>

            <div style={{ background: "#f8fafc", padding: "20px", borderRadius: "16px", marginBottom: "20px", fontSize: "14px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <p><strong>Shift Date:</strong> {selectedAuditLog.date} ({selectedAuditLog.day})</p>
              <p><strong>Check-In Timestamp:</strong> <span style={{ color: "#15803d", fontWeight: 700 }}>{selectedAuditLog.checkIn}</span></p>
              <p><strong>Check-Out Timestamp:</strong> <span style={{ color: "#00796b", fontWeight: 700 }}>{selectedAuditLog.checkOut}</span></p>
              <p><strong>Total Duration:</strong> {selectedAuditLog.duration}</p>
              <p><strong>GPS Location:</strong> {selectedAuditLog.location}</p>
              <p><strong>Tasks Completed:</strong> <em>"{selectedAuditLog.task}"</em></p>
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <button className="he-btn he-btn-primary" onClick={() => setSelectedAuditLog(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
