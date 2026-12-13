// frontend/src/pages/employee/EmployeeDashboard.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../../context/AuthContext";
import { useTask } from "../../context/TaskContext";
import { useToast } from "../../context/ToastContext";
import {
  FiBriefcase,
  FiClock,
  FiCheckCircle,
  FiDollarSign,
  FiCalendar,
  FiArrowRight,
  FiTrendingUp,
  FiAward,
  FiStar,
  FiActivity,
  FiSliders,
  FiShield,
  FiZap,
  FiCheckSquare,
  FiRotateCcw,
  FiPlay,
  FiSend
} from "react-icons/fi";
import "../../styles/dashboard.css";

export default function EmployeeDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { tasks } = useTask();
  const { showToast } = useToast();

  const employeeName = "Fatima Bibi"; // Default active employee profile for testing
  const myTasks = tasks.filter((t) => t.employeeName === employeeName);

  const assignedCount = myTasks.filter((t) => t.status === "Assigned").length;
  const inProgressCount = myTasks.filter((t) => t.status === "In Progress").length;
  const pendingCount = myTasks.filter((t) => t.status === "Pending Confirmation").length;
  const reassignedCount = myTasks.filter((t) => t.status === "Reassigned").length;
  const completedCount = myTasks.filter((t) => t.status === "Completed").length;

  // Interactive Overtime Calculator State
  const [overtimeHours, setOvertimeHours] = useState(10);
  const hourlyRate = 250;

  const handleQuickCheckIn = () => {
    showToast("Attendance marked: Checked In at 09:00 AM!", "success");
  };

  const performanceMetrics = [
    { title: "Active Assigned Tasks", value: `${inProgressCount + assignedCount + reassignedCount} Tasks`, trend: `${pendingCount} Pending Review`, icon: <FiCheckSquare />, color: "#00796b", bg: "#e0f2f1" },
    { title: "Monthly Base Salary", value: "Rs. 30,000", trend: "+Rs. 2,500 Bonus", icon: <FiDollarSign />, color: "#22c55e", bg: "#dcfce7" },
    { title: "Shift Punctuality", value: "98.5%", trend: "Top 5% Staff Rank", icon: <FiCheckCircle />, color: "#3b82f6", bg: "#dbeafe" },
    { title: "Employer Rating", value: "4.95 ★", trend: "18 Verified Reviews", icon: <FiStar />, color: "#f59e0b", bg: "#fef3c7" }
  ];

  const oversights = [
    { title: "My Tasks Overview", status: `${myTasks.length} Total`, text: `You have ${inProgressCount} task(s) in progress, ${pendingCount} pending confirmation, and ${reassignedCount} reassigned.`, type: reassignedCount > 0 ? "warning" : "good" },
    { title: "Attendance Streak", status: "24 Days On-Time", text: "Zero unexcused absences or late check-ins recorded in August.", type: "good" },
    { title: "Background Verification", status: "CNIC Verified", text: "NADRA CNIC verification level: Gold Certified.", type: "good" },
    { title: "Punctuality Incentive", status: "+Rs. 2,000 Earned", text: "Unlocked monthly 100% punctuality reward bonus.", type: "good" }
  ];

  const shiftSchedule = [
    { day: "Mon", hours: "8 hrs", status: "Completed" },
    { day: "Tue", hours: "8 hrs", status: "Completed" },
    { day: "Wed", hours: "8 hrs", status: "Completed" },
    { day: "Thu", hours: "8 hrs", status: "Completed" },
    { day: "Fri", hours: "8 hrs", status: "Completed" },
    { day: "Sat", hours: "4 hrs", status: "Scheduled" }
  ];

  return (
    <div className="dashboard-content">
      {/* Welcome Banner */}
      <motion.div
        className="dash-welcome-banner"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div>
          <h2>Welcome Back, {user?.name || "Employee Staff"} 👷</h2>
          <p>Employee Portal • Task Orders, Performance Insights, & Shift Controls.</p>
        </div>
        <button className="he-btn he-btn-primary" onClick={handleQuickCheckIn}>
          <FiClock /> Mark Shift Attendance
        </button>
      </motion.div>

      {/* 4 Stat Metrics */}
      <div className="metrics-grid">
        {performanceMetrics.map((m, idx) => (
          <div key={idx} className="metric-card-modern">
            <div className="mc-icon" style={{ backgroundColor: m.bg, color: m.color }}>
              {m.icon}
            </div>
            <div style={{ flex: 1 }}>
              <span className="mc-title">{m.title}</span>
              <h3 className="mc-val">{m.value}</h3>
              <span style={{ fontSize: "11px", fontWeight: 600, color: m.color, display: "flex", alignItems: "center", gap: "4px", marginTop: "2px" }}>
                <FiTrendingUp /> {m.trend}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* SECTION 1: KEY PERFORMANCE OVERSIGHTS */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "20px" }}>
        {oversights.map((o, i) => (
          <div key={i} className="dash-card" style={{ padding: "20px", borderLeft: `4px solid ${o.type === "good" ? "#22c55e" : "#f59e0b"}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
              <strong style={{ fontSize: "15px", color: "#0f172a" }}>{o.title}</strong>
              <span className={`he-badge ${o.type === "good" ? "he-badge-success" : "he-badge-warning"}`}>
                {o.status}
              </span>
            </div>
            <p style={{ fontSize: "13px", color: "#64748b", margin: 0 }}>{o.text}</p>
          </div>
        ))}
      </div>

      {/* SECTION 2: MY TASKS WORKFLOW SUMMARY WIDGET */}
      <div className="dash-card">
        <div className="dash-card-header">
          <div>
            <h3><FiCheckSquare style={{ color: "#00796b" }} /> My Tasks & Workflow Summary</h3>
            <p style={{ fontSize: "12px", color: "#64748b" }}>Synchronized status breakdown for assigned work orders</p>
          </div>
          <button className="he-btn he-btn-primary" style={{ padding: "6px 14px", fontSize: "12px" }} onClick={() => navigate("/employee/tasks")}>
            Open My Tasks <FiArrowRight />
          </button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px", marginBottom: "20px" }}>
          <div style={{ background: "#f8fafc", padding: "14px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
            <span style={{ fontSize: "12px", color: "#64748b" }}>Assigned</span>
            <h4 style={{ fontSize: "20px", fontWeight: 800, color: "#1d4ed8", margin: "4px 0" }}>{assignedCount}</h4>
            <span style={{ fontSize: "11px", color: "#94a3b8" }}>Awaiting start</span>
          </div>

          <div style={{ background: "#f8fafc", padding: "14px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
            <span style={{ fontSize: "12px", color: "#64748b" }}>In Progress</span>
            <h4 style={{ fontSize: "20px", fontWeight: 800, color: "#b45309", margin: "4px 0" }}>{inProgressCount}</h4>
            <span style={{ fontSize: "11px", color: "#94a3b8" }}>Currently working</span>
          </div>

          <div style={{ background: "#f8fafc", padding: "14px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
            <span style={{ fontSize: "12px", color: "#64748b" }}>Pending Confirmation</span>
            <h4 style={{ fontSize: "20px", fontWeight: 800, color: "#4338ca", margin: "4px 0" }}>{pendingCount}</h4>
            <span style={{ fontSize: "11px", color: "#94a3b8" }}>Submitted to employer</span>
          </div>

          <div style={{ background: "#fff7ed", padding: "14px", borderRadius: "12px", border: "1px solid #ffedd5" }}>
            <span style={{ fontSize: "12px", color: "#c2410c" }}>Reassigned</span>
            <h4 style={{ fontSize: "20px", fontWeight: 800, color: "#c2410c", margin: "4px 0" }}>{reassignedCount}</h4>
            <span style={{ fontSize: "11px", color: "#ea580c" }}>Requires rework</span>
          </div>

          <div style={{ background: "#f0fdf4", padding: "14px", borderRadius: "12px", border: "1px solid #bbf7d0" }}>
            <span style={{ fontSize: "12px", color: "#166534" }}>Completed</span>
            <h4 style={{ fontSize: "20px", fontWeight: 800, color: "#15803d", margin: "4px 0" }}>{completedCount}</h4>
            <span style={{ fontSize: "11px", color: "#16a34a" }}>Verified by employer</span>
          </div>
        </div>

        {/* Live Active Tasks List */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
          {myTasks.slice(0, 3).map((task) => (
            <div key={task.id} style={{ background: "#ffffff", padding: "16px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                <span className={`he-badge ${
                  task.priority === "Urgent" ? "he-badge-danger" :
                  task.priority === "High" ? "he-badge-warning" : "he-badge-info"
                }`}>{task.priority.toUpperCase()}</span>
                <span className={`he-badge ${
                  task.status === "Completed" ? "he-badge-success" :
                  task.status === "Pending Confirmation" ? "he-badge-primary" :
                  task.status === "Reassigned" ? "he-badge-danger" : "he-badge-info"
                }`}>{task.status.toUpperCase()}</span>
              </div>
              <strong style={{ fontSize: "15px", display: "block", color: "#0f172a", marginBottom: "4px" }}>{task.title}</strong>
              <p style={{ fontSize: "12px", color: "#64748b", margin: 0 }}>Employer: <strong>{task.employerName}</strong> • Due {task.dueDate} {task.dueTime}</p>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 3: Overtime Calculator & Weekly Shift Log */}
      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1.8fr", gap: "24px" }}>
        {/* Overtime Calculator Widget */}
        <div className="dash-card">
          <div className="dash-card-header">
            <h3><FiSliders style={{ color: "#00796b" }} /> Overtime Earnings Calculator</h3>
            <span className="he-badge he-badge-primary">Interactive Tool</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", fontWeight: 700, marginBottom: "6px" }}>
                <span>Overtime Hours Worked:</span>
                <span style={{ color: "#00796b" }}>{overtimeHours} Hours</span>
              </div>
              <input
                type="range"
                min="0"
                max="40"
                value={overtimeHours}
                onChange={(e) => setOvertimeHours(parseInt(e.target.value))}
                style={{ width: "100%", accentColor: "#00796b" }}
              />
            </div>

            <div style={{ background: "#e0f2f1", padding: "16px", borderRadius: "14px", textAlign: "center", border: "1px solid rgba(0,121,107,0.2)" }}>
              <span style={{ fontSize: "12px", color: "#00796b", fontWeight: 700, display: "block" }}>Estimated Overtime Earnings</span>
              <strong style={{ fontSize: "24px", color: "#00796b", fontWeight: 800 }}>+Rs. {(overtimeHours * hourlyRate).toLocaleString()}</strong>
              <span style={{ fontSize: "11px", color: "#64748b", display: "block", marginTop: "2px" }}>Calculated @ Rs. 250 / hour rate</span>
            </div>
          </div>
        </div>

        {/* Weekly Shift Hours Bar Graph */}
        <div className="dash-card">
          <div className="dash-card-header">
            <h3><FiActivity style={{ color: "#00796b" }} /> Weekly Shift Logs</h3>
            <span className="he-badge he-badge-success">44 Hours Total</span>
          </div>

          <div style={{ display: "flex", alignItems: "flex-end", justifyBetween: "space-between", height: "160px", padding: "16px 10px 0 10px", gap: "16px" }}>
            {shiftSchedule.map((s, idx) => (
              <div key={idx} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", height: "100%", justifyContent: "flex-end" }}>
                <span style={{ fontSize: "11px", fontWeight: 700, color: "#475569" }}>{s.hours}</span>
                <motion.div
                  style={{ width: "100%", maxWidth: "32px", background: s.status === "Completed" ? "var(--gradient-primary)" : "#cbd5e1", borderRadius: "6px 6px 0 0" }}
                  initial={{ height: 0 }}
                  animate={{ height: s.status === "Completed" ? "80%" : "40%" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                />
                <span style={{ fontSize: "12px", fontWeight: 600, color: "#64748b" }}>{s.day}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
