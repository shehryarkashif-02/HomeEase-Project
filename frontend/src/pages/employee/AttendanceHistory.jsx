// frontend/src/pages/employee/AttendanceHistory.jsx
import React, { useState } from "react";
import { FiCalendar, FiClock, FiCheckCircle, FiMapPin, FiTrendingUp } from "react-icons/fi";
import "../../styles/dashboard.css";

export default function AttendanceHistory() {
  const [selectedMonth, setSelectedMonth] = useState("August 2026");

  const attendanceLogs = [
    { id: 1, date: "2026-08-30", day: "Sunday", checkIn: "08:55 AM", checkOut: "05:05 PM", duration: "8 hrs 10 mins", punctuality: "On-Time", location: "F-7/2, Islamabad", status: "Present" },
    { id: 2, date: "2026-08-29", day: "Saturday", checkIn: "09:12 AM", checkOut: "05:15 PM", duration: "8 hrs 03 mins", punctuality: "12m Late", location: "F-7/2, Islamabad", status: "Late" },
    { id: 3, date: "2026-08-28", day: "Friday", checkIn: "08:50 AM", checkOut: "05:00 PM", duration: "8 hrs 10 mins", punctuality: "On-Time", location: "F-7/2, Islamabad", status: "Present" },
    { id: 4, date: "2026-08-27", day: "Thursday", checkIn: "08:58 AM", checkOut: "05:02 PM", duration: "8 hrs 04 mins", punctuality: "On-Time", location: "F-7/2, Islamabad", status: "Present" },
    { id: 5, date: "2026-08-26", day: "Wednesday", checkIn: "-", checkOut: "-", duration: "0 hrs", punctuality: "Approved Leave", location: "F-7/2, Islamabad", status: "Leave" },
    { id: 6, date: "2026-08-25", day: "Tuesday", checkIn: "08:52 AM", checkOut: "05:10 PM", duration: "8 hrs 18 mins", punctuality: "On-Time", location: "F-7/2, Islamabad", status: "Present" }
  ];

  return (
    <div className="dashboard-content">
      <div className="dash-card-header">
        <div>
          <h2>My Shift Attendance History</h2>
          <p style={{ color: "#64748b", fontSize: "14px" }}>Complete log of your daily check-in timestamps, check-out hours, and punctuality scores.</p>
        </div>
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

      {/* Summary Stat Widgets */}
      <div className="metrics-grid">
        <div className="metric-card-modern">
          <div className="mc-icon" style={{ backgroundColor: "#dcfce7", color: "#15803d" }}><FiCheckCircle /></div>
          <div><span className="mc-title">Shifts Completed</span><h3 className="mc-val">24 Shifts</h3></div>
        </div>
        <div className="metric-card-modern">
          <div className="mc-icon" style={{ backgroundColor: "#e0f2f1", color: "#00796b" }}><FiTrendingUp /></div>
          <div><span className="mc-title">Punctuality Score</span><h3 className="mc-val">98.5%</h3></div>
        </div>
        <div className="metric-card-modern">
          <div className="mc-icon" style={{ backgroundColor: "#dbeafe", color: "#1d4ed8" }}><FiClock /></div>
          <div><span className="mc-title">Hours Logged</span><h3 className="mc-val">186 Hours</h3></div>
        </div>
      </div>

      {/* Attendance History Table */}
      <div className="dash-card">
        <div className="table-responsive">
          <table className="he-table">
            <thead>
              <tr>
                <th>Date & Day</th>
                <th>Check-In Time</th>
                <th>Check-Out Time</th>
                <th>Shift Duration</th>
                <th>Punctuality Audit</th>
                <th>Location</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {attendanceLogs.map((a) => (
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
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
