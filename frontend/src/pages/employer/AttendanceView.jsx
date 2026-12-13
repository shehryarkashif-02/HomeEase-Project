// frontend/src/pages/employer/AttendanceView.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FiCheckSquare,
  FiClock,
  FiUser,
  FiCalendar,
  FiMapPin,
  FiCheckCircle,
  FiAlertCircle,
  FiEye,
  FiTrendingUp,
  FiX,
  FiFilter
} from "react-icons/fi";
import "../../styles/dashboard.css";

export default function AttendanceView() {
  const [selectedMonth, setSelectedMonth] = useState("August 2026");
  const [selectedStaff, setSelectedStaff] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedLog, setSelectedLog] = useState(null);

  const attendanceLogs = [
    {
      id: 1,
      date: "2026-08-30",
      day: "Sunday",
      employeeName: "Fatima Bibi",
      role: "House Maid & Cleaning",
      scheduledShift: "09:00 AM - 05:00 PM",
      checkIn: "08:55 AM",
      checkOut: "05:05 PM",
      duration: "8 hrs 10 mins",
      punctuality: "On-Time",
      locality: "F-7/2, Sector F-7, Islamabad",
      gpsVerified: true,
      status: "Present",
      notes: "Completed deep cleaning of living room, bedrooms & kitchen."
    },
    {
      id: 2,
      date: "2026-08-29",
      day: "Saturday",
      employeeName: "Tariq Mahmood",
      role: "Home Chef & Cooking",
      scheduledShift: "05:00 PM - 09:00 PM",
      checkIn: "04:50 PM",
      checkOut: "09:10 PM",
      duration: "4 hrs 20 mins",
      punctuality: "On-Time",
      locality: "F-7/2, Sector F-7, Islamabad",
      gpsVerified: true,
      status: "Present",
      notes: "Prepared weekend dinner for 8 family guests."
    },
    {
      id: 3,
      date: "2026-08-28",
      day: "Friday",
      employeeName: "Fatima Bibi",
      role: "House Maid & Cleaning",
      scheduledShift: "09:00 AM - 05:00 PM",
      checkIn: "09:12 AM",
      checkOut: "05:15 PM",
      duration: "8 hrs 03 mins",
      punctuality: "12m Late",
      locality: "F-7/2, Sector F-7, Islamabad",
      gpsVerified: true,
      status: "Late",
      notes: "Arrived slightly late due to rain; completed full hours at checkout."
    },
    {
      id: 4,
      date: "2026-08-27",
      day: "Thursday",
      employeeName: "Fatima Bibi",
      role: "House Maid & Cleaning",
      scheduledShift: "09:00 AM - 05:00 PM",
      checkIn: "08:58 AM",
      checkOut: "05:00 PM",
      duration: "8 hrs 02 mins",
      punctuality: "On-Time",
      locality: "F-7/2, Sector F-7, Islamabad",
      gpsVerified: true,
      status: "Present",
      notes: "Regular shift completed."
    }
  ];

  const filteredLogs = attendanceLogs.filter((log) => {
    const matchesStaff = selectedStaff === "All" || log.employeeName === selectedStaff;
    const matchesStatus = statusFilter === "All" || log.status === statusFilter;
    return matchesStaff && matchesStatus;
  });

  return (
    <div className="dashboard-content">
      {/* Header Banner */}
      <motion.div
        className="dash-welcome-banner"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div>
          <h2>Staff Attendance Verification Hub</h2>
          <p>Real-time shift check-in logs, GPS geofence verifications, and staff punctuality audits.</p>
        </div>
        <div style={{ display: "flex", gap: "12px" }}>
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            style={{ padding: "10px 16px", borderRadius: "20px", border: "1px solid rgba(255,255,255,0.3)", background: "rgba(255,255,255,0.15)", color: "#ffffff", fontSize: "13px", outline: "none", cursor: "pointer" }}
          >
            <option value="August 2026" style={{ color: "#0f172a" }}>August 2026</option>
            <option value="July 2026" style={{ color: "#0f172a" }}>July 2026</option>
            <option value="June 2026" style={{ color: "#0f172a" }}>June 2026</option>
          </select>
        </div>
      </motion.div>

      {/* 4 Stat Metric Cards */}
      <div className="metrics-grid">
        <div className="metric-card-modern">
          <div className="mc-icon" style={{ backgroundColor: "#dcfce7", color: "#15803d" }}><FiCheckSquare /></div>
          <div><span className="mc-title">Shifts Present</span><h3 className="mc-val">28 Shifts</h3></div>
        </div>
        <div className="metric-card-modern">
          <div className="mc-icon" style={{ backgroundColor: "#e0f2f1", color: "#00796b" }}><FiTrendingUp /></div>
          <div><span className="mc-title">Punctuality Score</span><h3 className="mc-val">96.4%</h3></div>
        </div>
        <div className="metric-card-modern">
          <div className="mc-icon" style={{ backgroundColor: "#dbeafe", color: "#1d4ed8" }}><FiClock /></div>
          <div><span className="mc-title">Total Hours Worked</span><h3 className="mc-val">198 Hours</h3></div>
        </div>
        <div className="metric-card-modern">
          <div className="mc-icon" style={{ backgroundColor: "#fef3c7", color: "#b45309" }}><FiAlertCircle /></div>
          <div><span className="mc-title">Late / Leave Requests</span><h3 className="mc-val">1 Late / 1 Leave</h3></div>
        </div>
      </div>

      {/* Filter Control Bar */}
      <div style={{ display: "flex", gap: "16px", marginBottom: "20px", flexWrap: "wrap", alignItems: "center" }}>
        <select
          value={selectedStaff}
          onChange={(e) => setSelectedStaff(e.target.value)}
          className="select-field"
          style={{ width: "auto", minWidth: "180px" }}
        >
          <option value="All">All Staff Members</option>
          <option value="Fatima Bibi">Fatima Bibi (Maid)</option>
          <option value="Tariq Mahmood">Tariq Mahmood (Chef)</option>
        </select>

        <div style={{ display: "flex", gap: "8px" }}>
          {["All", "Present", "Late"].map((st) => (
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
      </div>

      {/* Main Attendance Table */}
      <div className="dash-card">
        <div className="table-responsive">
          <table className="he-table">
            <thead>
              <tr>
                <th>Date & Day</th>
                <th>Helper Staff</th>
                <th>Scheduled Shift</th>
                <th>Check-In Time</th>
                <th>Check-Out Time</th>
                <th>Duration</th>
                <th>GPS Geofence</th>
                <th>Status</th>
                <th>Audit</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map((log) => (
                <tr key={log.id}>
                  <td>
                    <strong>{log.date}</strong>
                    <span style={{ fontSize: "12px", color: "#64748b", display: "block" }}>{log.day}</span>
                  </td>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <div style={{ width: "34px", height: "34px", borderRadius: "50%", background: "#e0f2f1", color: "#00796b", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px" }}>
                        {log.employeeName.charAt(0)}
                      </div>
                      <div>
                        <strong style={{ fontSize: "14px" }}>{log.employeeName}</strong>
                        <span style={{ fontSize: "11px", color: "#64748b", display: "block" }}>{log.role}</span>
                      </div>
                    </div>
                  </td>
                  <td>{log.scheduledShift}</td>
                  <td>
                    <span style={{ color: log.punctuality.includes("Late") ? "#b45309" : "#15803d", fontWeight: 700 }}>
                      <FiClock style={{ verticalAlign: "middle" }} /> {log.checkIn}
                    </span>
                    <span style={{ fontSize: "11px", color: "#64748b", display: "block" }}>({log.punctuality})</span>
                  </td>
                  <td><strong>{log.checkOut}</strong></td>
                  <td><strong>{log.duration}</strong></td>
                  <td>
                    <span style={{ fontSize: "12px", color: "#334155", display: "flex", alignItems: "center", gap: "4px" }}>
                      <FiMapPin style={{ color: "#22c55e" }} /> {log.locality}
                    </span>
                  </td>
                  <td>
                    <span className={`he-badge ${log.status === "Present" ? "he-badge-success" : "he-badge-warning"}`}>
                      {log.status.toUpperCase()}
                    </span>
                  </td>
                  <td>
                    <button className="he-btn he-btn-outline" style={{ padding: "4px 10px", fontSize: "12px" }} onClick={() => setSelectedLog(log)}>
                      <FiEye /> Audit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Audit Modal */}
      {selectedLog && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <h3 style={{ fontSize: "20px", fontWeight: 700 }}>Shift Audit Log — {selectedLog.date}</h3>
              <FiX style={{ cursor: "pointer", fontSize: "20px" }} onClick={() => setSelectedLog(null)} />
            </div>

            <div style={{ background: "#f8fafc", padding: "20px", borderRadius: "16px", marginBottom: "20px", fontSize: "14px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <p><strong>Staff Helper:</strong> {selectedLog.employeeName} ({selectedLog.role})</p>
              <p><strong>Shift Date & Day:</strong> {selectedLog.date} ({selectedLog.day})</p>
              <p><strong>Scheduled Shift:</strong> {selectedLog.scheduledShift}</p>
              <p><strong>Check-In Timestamp:</strong> <span style={{ color: "#15803d", fontWeight: 700 }}>{selectedLog.checkIn}</span></p>
              <p><strong>Check-Out Timestamp:</strong> <span style={{ color: "#00796b", fontWeight: 700 }}>{selectedLog.checkOut}</span></p>
              <p><strong>Total Duration:</strong> {selectedLog.duration}</p>
              <p><strong>Location Verification:</strong> <FiCheckCircle style={{ color: "#22c55e", verticalAlign: "middle" }} /> GPS Geofence Verified ({selectedLog.locality})</p>
              <p><strong>Shift Notes:</strong> <em>"{selectedLog.notes}"</em></p>
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <button className="he-btn he-btn-primary" onClick={() => setSelectedLog(null)}>Close Audit</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
