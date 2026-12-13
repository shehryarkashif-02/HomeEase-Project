// frontend/src/pages/employer/EmployerDashboard.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../../context/AuthContext";
import { useTask } from "../../context/TaskContext";
import { useToast } from "../../context/ToastContext";
import {
  FiUsers,
  FiCalendar,
  FiCheckSquare,
  FiPlusCircle,
  FiArrowRight,
  FiClock,
  FiTrendingUp,
  FiDollarSign,
  FiPieChart,
  FiActivity,
  FiSliders,
  FiCheckCircle,
  FiMapPin,
  FiShield,
  FiAlertTriangle,
  FiAward,
  FiZap,
  FiXCircle,
  FiCheck
} from "react-icons/fi";
import "../../styles/dashboard.css";

export default function EmployerDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { tasks, confirmTaskCompletion, rejectTaskCompletion } = useTask();
  const { showToast } = useToast();

  const [activeTimeframe, setActiveTimeframe] = useState("This Month");

  // Salary Calculator State
  const [calcService, setCalcService] = useState("Maid");
  const [calcHours, setCalcHours] = useState(6);
  const [calcDays, setCalcDays] = useState(6);

  const pendingConfirmations = tasks.filter((t) => t.status === "Pending Confirmation");
  const inProgressTasks = tasks.filter((t) => t.status === "In Progress");
  const completedTasks = tasks.filter((t) => t.status === "Completed");

  const getEstimatedCost = () => {
    let rate = 200;
    if (calcService === "Chef") rate = 350;
    if (calcService === "Driver") rate = 250;
    if (calcService === "Security Guard") rate = 300;
    return calcHours * calcDays * 4.3 * rate;
  };

  const metrics = [
    { title: "Active Staff Hires", value: "3 Helpers", trend: "+1 New Hired", icon: <FiUsers />, color: "#00796b", bg: "#e0f2f1" },
    { title: "Pending Task Reviews", value: `${pendingConfirmations.length} Pending`, trend: pendingConfirmations.length > 0 ? "Requires Action" : "All Clear", icon: <FiClock />, color: "#4338ca", bg: "#e0e7ff" },
    { title: "Shift Attendance Rate", value: "96.4%", trend: "24 Days On-Time", icon: <FiCheckSquare />, color: "#22c55e", bg: "#dcfce7" },
    { title: "Monthly Expenditure", value: "Rs. 42,500", trend: "Rs. 2,500 Under Budget", icon: <FiDollarSign />, color: "#3b82f6", bg: "#dbeafe" }
  ];

  const categoryBreakdown = [
    { category: "House Cleaning & Maid", amount: "Rs. 18,000", percentage: 42, color: "#00796b" },
    { category: "Home Cooking & Chef", amount: "Rs. 12,500", percentage: 29, color: "#3b82f6" },
    { category: "24/7 Security Guard", amount: "Rs. 8,000", percentage: 19, color: "#f59e0b" },
    { category: "Personal Driver", amount: "Rs. 4,000", percentage: 10, color: "#8b5cf6" }
  ];

  const monthlyTrends = [
    { month: "Mar", spent: 28000, height: "45%" },
    { month: "Apr", spent: 32000, height: "55%" },
    { month: "May", spent: 35000, height: "65%" },
    { month: "Jun", spent: 38000, height: "75%" },
    { month: "Jul", spent: 40000, height: "85%" },
    { month: "Aug", spent: 42500, height: "100%" }
  ];

  const oversights = [
    { title: "Task Review Oversights", status: `${pendingConfirmations.length} Pending`, text: pendingConfirmations.length > 0 ? `${pendingConfirmations.length} employee task completion(s) await your review and confirmation.` : "All employee work submissions have been reviewed.", type: pendingConfirmations.length > 0 ? "warning" : "good" },
    { title: "Punctuality Rating", status: "Excellent", text: "Staff arrived on-time for 96.4% of shifts in August.", type: "good" },
    { title: "Background Safety", status: "100% Verified", text: "All 3 active helpers passed Nadra CNIC & police verification.", type: "good" },
    { title: "Budget Efficiency", status: "5.5% Saved", text: "Current spending is Rs. 2,500 under your allocated monthly budget.", type: "good" }
  ];

  const handleQuickConfirm = (taskId, title) => {
    confirmTaskCompletion(taskId, "Ahmed Ali");
    showToast(`Confirmed completion for "${title}"!`, "success");
  };

  return (
    <div className="dashboard-content">
      {/* Welcome Banner */}
      <motion.div
        className="dash-welcome-banner"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div>
          <h2>Welcome Back, {user?.name || "Employer"} 👋</h2>
          <p>Household Intelligence, Staff Security Oversights, & Task Verification.</p>
        </div>
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <select
            value={activeTimeframe}
            onChange={(e) => setActiveTimeframe(e.target.value)}
            style={{ padding: "8px 14px", borderRadius: "20px", border: "1px solid rgba(255,255,255,0.3)", background: "rgba(255,255,255,0.15)", color: "#ffffff", fontSize: "13px", outline: "none", cursor: "pointer" }}
          >
            <option value="This Month" style={{ color: "#0f172a" }}>This Month</option>
            <option value="Last 3 Months" style={{ color: "#0f172a" }}>Last 3 Months</option>
            <option value="Year 2026" style={{ color: "#0f172a" }}>Year 2026</option>
          </select>
          <button className="he-btn he-btn-primary" onClick={() => navigate("/employer/hire")}>
            <FiPlusCircle /> Hire Helper
          </button>
        </div>
      </motion.div>

      {/* 4 Primary Metrics */}
      <div className="metrics-grid">
        {metrics.map((m, idx) => (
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

      {/* SECTION 1: KEY HOUSEHOLD OVERSIGHTS CARDS */}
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

      {/* SECTION 2: DEDICATED PENDING TASK CONFIRMATIONS WIDGET */}
      {pendingConfirmations.length > 0 && (
        <div className="dash-card" style={{ background: "#f5f3ff", border: "1px solid #c7d2fe" }}>
          <div className="dash-card-header">
            <div>
              <h3><FiClock style={{ color: "#4338ca" }} /> Pending Task Confirmations ({pendingConfirmations.length})</h3>
              <p style={{ fontSize: "12px", color: "#4338ca" }}>{pendingConfirmations.length} task(s) require your verification before completion.</p>
            </div>
            <button className="he-btn he-btn-primary" style={{ fontSize: "12px", padding: "6px 12px", background: "#4338ca" }} onClick={() => navigate("/employer/tasks")}>
              Review Tasks <FiArrowRight />
            </button>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "16px" }}>
            {pendingConfirmations.map((t) => (
              <div key={t.id} style={{ background: "#ffffff", padding: "16px", borderRadius: "12px", border: "1px solid #ddd6fe" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                  <span className="he-badge he-badge-primary">Submitted For Confirmation</span>
                  <span style={{ fontSize: "11px", color: "#64748b" }}>{t.id}</span>
                </div>
                <strong style={{ fontSize: "15px", display: "block", color: "#0f172a", marginBottom: "4px" }}>{t.title}</strong>
                <p style={{ fontSize: "12px", color: "#64748b", margin: "0 0 8px 0" }}>Employee: <strong>{t.employeeName}</strong></p>

                {t.completionNote && (
                  <div style={{ background: "#f8fafc", padding: "8px 10px", borderRadius: "6px", fontSize: "11px", color: "#334155", fontStyle: "italic", marginBottom: "12px" }}>
                    "{t.completionNote}"
                  </div>
                )}

                <div style={{ display: "flex", gap: "8px" }}>
                  <button
                    className="he-btn he-btn-primary"
                    style={{ flex: 1, padding: "6px", fontSize: "12px", background: "#15803d" }}
                    onClick={() => handleQuickConfirm(t.id, t.title)}
                  >
                    <FiCheck /> Confirm
                  </button>
                  <button
                    className="he-btn he-btn-outline"
                    style={{ flex: 1, padding: "6px", fontSize: "12px" }}
                    onClick={() => navigate("/employer/tasks")}
                  >
                    Review Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 3: Salary Calculator Tool & Expense Trend Chart */}
      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1.8fr", gap: "24px" }}>
        {/* Salary Calculator Tool */}
        <div className="dash-card" style={{ background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)" }}>
          <div className="dash-card-header">
            <h3><FiSliders style={{ color: "#00796b" }} /> Household Expense Calculator</h3>
            <span className="he-badge he-badge-primary">Live Tool</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div>
              <label style={{ fontSize: "12px", fontWeight: 700, color: "#334155", display: "block", marginBottom: "6px" }}>Select Helper Category</label>
              <select
                value={calcService}
                onChange={(e) => setCalcService(e.target.value)}
                className="select-field"
                style={{ width: "100%" }}
              >
                <option value="Maid">House Maid & Cleaning (Rs. 200/hr)</option>
                <option value="Chef">Home Chef & Cooking (Rs. 350/hr)</option>
                <option value="Driver">Personal Driver (Rs. 250/hr)</option>
                <option value="Security Guard">24/7 Security Guard (Rs. 300/hr)</option>
              </select>
            </div>

            <div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", fontWeight: 700, marginBottom: "4px" }}>
                <span>Hours Per Shift:</span>
                <span style={{ color: "#00796b" }}>{calcHours} Hours / day</span>
              </div>
              <input
                type="range"
                min="2"
                max="12"
                value={calcHours}
                onChange={(e) => setCalcHours(parseInt(e.target.value))}
                style={{ width: "100%", accentColor: "#00796b" }}
              />
            </div>

            <div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", fontWeight: 700, marginBottom: "4px" }}>
                <span>Days Per Week:</span>
                <span style={{ color: "#00796b" }}>{calcDays} Days / week</span>
              </div>
              <input
                type="range"
                min="1"
                max="7"
                value={calcDays}
                onChange={(e) => setCalcDays(parseInt(e.target.value))}
                style={{ width: "100%", accentColor: "#00796b" }}
              />
            </div>

            <div style={{ background: "#e0f2f1", padding: "16px", borderRadius: "14px", textAlign: "center", border: "1px solid rgba(0,121,107,0.2)" }}>
              <span style={{ fontSize: "12px", color: "#00796b", fontWeight: 700, display: "block" }}>Estimated Monthly Expense</span>
              <strong style={{ fontSize: "24px", color: "#00796b", fontWeight: 800 }}>Rs. {Math.round(getEstimatedCost()).toLocaleString()}</strong>
            </div>
          </div>
        </div>

        {/* Monthly Expense Trend Chart */}
        <div className="dash-card">
          <div className="dash-card-header">
            <div>
              <h3><FiActivity style={{ color: "#00796b" }} /> Monthly Expense History</h3>
              <p style={{ fontSize: "12px", color: "#64748b" }}>Monthly expenditure on domestic staff (PKR)</p>
            </div>
            <span className="he-badge he-badge-success">+12.5% vs Prev Period</span>
          </div>

          <div style={{ display: "flex", alignItems: "flex-end", justifyBetween: "space-between", height: "180px", padding: "20px 10px 0 10px", gap: "20px" }}>
            {monthlyTrends.map((t, idx) => (
              <div key={idx} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", height: "100%", justifyContent: "flex-end" }}>
                <span style={{ fontSize: "11px", fontWeight: 700, color: "#475569" }}>{(t.spent / 1000).toFixed(1)}k</span>
                <motion.div
                  style={{ width: "100%", maxWidth: "36px", background: idx === 5 ? "var(--gradient-primary)" : "#cbd5e1", borderRadius: "8px 8px 0 0" }}
                  initial={{ height: 0 }}
                  animate={{ height: t.height }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                />
                <span style={{ fontSize: "12px", fontWeight: 600, color: "#64748b" }}>{t.month}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 4: Synchronized Active Staff Tasks Overview */}
      <div className="dash-card">
        <div className="dash-card-header">
          <div>
            <h3><FiCheckSquare style={{ color: "#00796b" }} /> Active Staff Tasks Overview</h3>
            <p style={{ fontSize: "12px", color: "#64748b" }}>Current work assigned to your hired domestic helpers</p>
          </div>
          <button className="text-link-btn" onClick={() => navigate("/employer/tasks")}>
            Manage Tasks <FiArrowRight />
          </button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
          {tasks.slice(0, 3).map((task) => (
            <div key={task.id} style={{ background: "#f8fafc", padding: "16px", borderRadius: "14px", border: "1px solid #e2e8f0" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                <span className={`he-badge ${
                  task.priority === "Urgent" ? "he-badge-danger" :
                  task.priority === "High" ? "he-badge-warning" : "he-badge-info"
                }`}>{task.priority.toUpperCase()} PRIORITY</span>
                <span className={`he-badge ${
                  task.status === "Completed" ? "he-badge-success" :
                  task.status === "Pending Confirmation" ? "he-badge-primary" :
                  task.status === "In Progress" ? "he-badge-info" :
                  task.status === "Reassigned" ? "he-badge-danger" : "he-badge-warning"
                }`}>{task.status.toUpperCase()}</span>
              </div>
              <strong style={{ fontSize: "15px", display: "block", color: "#0f172a", marginBottom: "4px" }}>{task.title}</strong>
              <p style={{ fontSize: "12px", color: "#64748b", margin: 0 }}>Assigned To: <strong>{task.employeeName}</strong> • Due {task.dueDate} {task.dueTime}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
