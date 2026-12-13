// frontend/src/pages/employee/EmployeeTasks.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTask } from "../../context/TaskContext";
import { useToast } from "../../context/ToastContext";
import { initialHiredEmployees } from "../../data/mockData";
import {
  FiCheckSquare,
  FiClock,
  FiCheckCircle,
  FiPlay,
  FiEye,
  FiMapPin,
  FiUser,
  FiFileText,
  FiX,
  FiAlertTriangle,
  FiRefreshCw,
  FiFilter,
  FiSearch,
  FiSend,
  FiRotateCcw,
  FiActivity,
  FiMessageSquare,
  FiCheck
} from "react-icons/fi";
import "../../styles/dashboard.css";

export default function EmployeeTasks() {
  const { showToast } = useToast();
  const { tasks, startTask, submitTaskDone, resumeTask } = useTask();

  // Employee Selection (Defaults to Fatima Bibi, allow switching for demo)
  const [selectedEmployeeName, setSelectedEmployeeName] = useState("Fatima Bibi");

  // Filters & Tabs
  const [activeTab, setActiveTab] = useState("All"); // All | Today | In Progress | Pending Confirmation | Reassigned | Completed
  const [searchQuery, setSearchQuery] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("All");

  // Modals
  const [selectedTask, setSelectedTask] = useState(null);
  const [completeModalTask, setCompleteModalTask] = useState(null);
  const [completionNote, setCompletionNote] = useState("");

  // History Category Filter state for details modal
  const [historyCategoryFilter, setHistoryCategoryFilter] = useState("All");

  // Filter tasks for current selected employee
  const employeeTasks = tasks.filter((t) => t.employeeName === selectedEmployeeName);

  // Compute Metrics for current employee
  const totalMyTasks = employeeTasks.length;
  const assignedCount = employeeTasks.filter((t) => t.status === "Assigned").length;
  const inProgressCount = employeeTasks.filter((t) => t.status === "In Progress").length;
  const pendingCount = employeeTasks.filter((t) => t.status === "Pending Confirmation").length;
  const reassignedCount = employeeTasks.filter((t) => t.status === "Reassigned").length;
  const completedCount = employeeTasks.filter((t) => t.status === "Completed").length;
  const overdueCount = employeeTasks.filter((t) => t.status === "Overdue").length;

  // Filter logic
  const filteredTasks = employeeTasks.filter((t) => {
    const matchesSearch =
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.employerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.location.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesPriority = priorityFilter === "All" || t.priority === priorityFilter;

    let matchesTab = true;
    if (activeTab === "Today") {
      const todayStr = new Date().toISOString().split("T")[0];
      matchesTab = t.dueDate === todayStr;
    } else if (activeTab === "In Progress") {
      matchesTab = t.status === "In Progress";
    } else if (activeTab === "Pending Confirmation") {
      matchesTab = t.status === "Pending Confirmation";
    } else if (activeTab === "Reassigned") {
      matchesTab = t.status === "Reassigned";
    } else if (activeTab === "Completed") {
      matchesTab = t.status === "Completed";
    }

    return matchesSearch && matchesPriority && matchesTab;
  });

  // Handle Start Task
  const handleStartTask = (taskId) => {
    startTask(taskId, selectedEmployeeName);
    showToast("Task started successfully! Status set to In Progress.", "success");
  };

  // Handle Resume Task
  const handleResumeTask = (taskId) => {
    resumeTask(taskId, selectedEmployeeName);
    showToast("Task resumed! You can now complete the remaining work.", "info");
  };

  // Handle Complete Submit Modal
  const handleCompleteSubmit = (e) => {
    e.preventDefault();
    if (!completeModalTask) return;

    submitTaskDone(completeModalTask.id, completionNote, selectedEmployeeName);
    showToast("Task submitted for employer confirmation.", "success");
    setCompleteModalTask(null);
    setCompletionNote("");
  };

  // Stepper calculations for task detail view
  const getStepState = (task, stepIndex) => {
    const s = task.status;
    if (stepIndex === 1) return { done: true, label: "Assigned" };
    if (stepIndex === 2) {
      const done = s === "In Progress" || s === "Pending Confirmation" || s === "Completed" || s === "Reassigned";
      return { done, active: s === "In Progress", label: "In Progress" };
    }
    if (stepIndex === 3) {
      const done = s === "Pending Confirmation" || s === "Completed";
      const isReassigned = s === "Reassigned";
      return { done, active: s === "Pending Confirmation", isReassigned, label: "Submitted" };
    }
    if (stepIndex === 4) {
      const done = s === "Completed";
      return { done, active: s === "Pending Confirmation", label: "Confirmation" };
    }
    return { done: false };
  };

  return (
    <div className="dashboard-content">
      {/* Top Welcome & Employee Switcher Banner */}
      <motion.div
        className="dash-welcome-banner"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div>
          <h2>My Assigned Tasks & Work Orders</h2>
          <p>View assigned tasks, update work progress, and submit completed tasks for employer confirmation.</p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <label style={{ fontSize: "12px", color: "rgba(255,255,255,0.9)", fontWeight: 600 }}>Active Profile:</label>
          <select
            value={selectedEmployeeName}
            onChange={(e) => setSelectedEmployeeName(e.target.value)}
            style={{
              padding: "7px 14px",
              borderRadius: "20px",
              border: "1px solid rgba(255,255,255,0.4)",
              background: "rgba(255,255,255,0.2)",
              color: "#ffffff",
              fontSize: "13px",
              fontWeight: 700,
              outline: "none",
              cursor: "pointer"
            }}
          >
            {initialHiredEmployees.map((emp) => (
              <option key={emp.id} value={emp.name} style={{ color: "#0f172a" }}>
                {emp.name} ({emp.role})
              </option>
            ))}
          </select>
        </div>
      </motion.div>

      {/* Metrics Row */}
      <div className="metrics-grid">
        <div className="metric-card-modern">
          <div className="mc-icon" style={{ backgroundColor: "#e0f2f1", color: "#00796b" }}><FiCheckSquare /></div>
          <div><span className="mc-title">Total Tasks</span><h3 className="mc-val">{totalMyTasks}</h3></div>
        </div>
        <div className="metric-card-modern">
          <div className="mc-icon" style={{ backgroundColor: "#dbeafe", color: "#1d4ed8" }}><FiClock /></div>
          <div><span className="mc-title">Assigned</span><h3 className="mc-val">{assignedCount}</h3></div>
        </div>
        <div className="metric-card-modern">
          <div className="mc-icon" style={{ backgroundColor: "#fef3c7", color: "#b45309" }}><FiActivity /></div>
          <div><span className="mc-title">In Progress</span><h3 className="mc-val">{inProgressCount}</h3></div>
        </div>
        <div className="metric-card-modern">
          <div className="mc-icon" style={{ backgroundColor: "#e0e7ff", color: "#4338ca" }}><FiSend /></div>
          <div><span className="mc-title">Pending Review</span><h3 className="mc-val">{pendingCount}</h3></div>
        </div>
        <div className="metric-card-modern">
          <div className="mc-icon" style={{ backgroundColor: "#ffedd5", color: "#c2410c" }}><FiRotateCcw /></div>
          <div><span className="mc-title">Reassigned</span><h3 className="mc-val" style={{ color: "#c2410c" }}>{reassignedCount}</h3></div>
        </div>
        <div className="metric-card-modern">
          <div className="mc-icon" style={{ backgroundColor: "#dcfce7", color: "#15803d" }}><FiCheckCircle /></div>
          <div><span className="mc-title">Completed</span><h3 className="mc-val">{completedCount}</h3></div>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="dash-card" style={{ padding: "14px 20px", marginBottom: "20px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
          {/* Tabs */}
          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
            {[
              { label: `All Tasks (${totalMyTasks})`, key: "All" },
              { label: "Today's Tasks", key: "Today" },
              { label: `In Progress (${inProgressCount})`, key: "In Progress" },
              { label: `Pending Review (${pendingCount})`, key: "Pending Confirmation" },
              { label: `Reassigned (${reassignedCount})`, key: "Reassigned" },
              { label: `Completed (${completedCount})`, key: "Completed" }
            ].map((tab) => (
              <button
                key={tab.key}
                className={`he-btn ${activeTab === tab.key ? "he-btn-primary" : "he-btn-outline"}`}
                style={{ padding: "6px 12px", fontSize: "12px" }}
                onClick={() => setActiveTab(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search & Priority Filter */}
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <div style={{ position: "relative" }}>
              <FiSearch style={{ position: "absolute", left: "10px", top: "50%", transform: "translateY(-50%)", color: "#94a3b8" }} />
              <input
                type="text"
                placeholder="Search my tasks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="select-field"
                style={{ paddingLeft: "32px", padding: "6px 12px 6px 32px", fontSize: "12px", width: "180px" }}
              />
            </div>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="select-field"
              style={{ padding: "6px 10px", fontSize: "12px" }}
            >
              <option value="All">All Priorities</option>
              <option value="Low">Low</option>
              <option value="Normal">Normal</option>
              <option value="High">High</option>
              <option value="Urgent">Urgent</option>
            </select>
          </div>
        </div>
      </div>

      {/* Task Cards Grid */}
      {filteredTasks.length === 0 ? (
        <div className="dash-card" style={{ textAlign: "center", padding: "40px", color: "#64748b" }}>
          <FiCheckSquare style={{ fontSize: "36px", color: "#cbd5e1", marginBottom: "10px" }} />
          <h3>No tasks found</h3>
          <p style={{ fontSize: "13px" }}>There are no tasks matching your selected filters for {selectedEmployeeName}.</p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(330px, 1fr))", gap: "20px" }}>
          {filteredTasks.map((task) => (
            <div
              key={task.id}
              className="dash-card"
              style={{
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                borderLeft:
                  task.status === "Reassigned"
                    ? "4px solid #ea580c"
                    : task.status === "Pending Confirmation"
                    ? "4px solid #6366f1"
                    : task.status === "Completed"
                    ? "4px solid #22c55e"
                    : task.status === "In Progress"
                    ? "4px solid #3b82f6"
                    : "4px solid #cbd5e1"
              }}
            >
              {/* Header Badges */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "10px" }}>
                <span className={`he-badge ${
                  task.priority === "Urgent" ? "he-badge-danger" :
                  task.priority === "High" ? "he-badge-warning" : "he-badge-info"
                }`}>
                  {task.priority.toUpperCase()} PRIORITY
                </span>

                <span className={`he-badge ${
                  task.status === "Completed" ? "he-badge-success" :
                  task.status === "Pending Confirmation" ? "he-badge-primary" :
                  task.status === "In Progress" ? "he-badge-info" :
                  task.status === "Reassigned" ? "he-badge-danger" :
                  task.status === "Overdue" ? "he-badge-danger" : "he-badge-warning"
                }`}>
                  {task.status.toUpperCase()}
                </span>
              </div>

              {/* Title & Ref */}
              <h4 style={{ fontSize: "16px", fontWeight: 700, color: "#0f172a", marginBottom: "4px" }}>{task.title}</h4>
              <span style={{ fontSize: "11px", color: "#94a3b8", display: "block", marginBottom: "10px" }}>Ref: {task.id}</span>
              <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "14px", flex: 1, lineClamp: 2 }}>{task.description}</p>

              {/* REASSIGNED ALERT BOX */}
              {task.status === "Reassigned" && (
                <div style={{ background: "#fff7ed", border: "1px solid #ffedd5", padding: "12px", borderRadius: "10px", marginBottom: "14px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#c2410c", fontWeight: 700, fontSize: "12px", marginBottom: "4px" }}>
                    <FiRotateCcw /> Reassigned by Employer
                  </div>
                  <strong style={{ fontSize: "11px", color: "#7c2d12", display: "block" }}>Employer Feedback / Rejection Reason:</strong>
                  <p style={{ fontSize: "12px", color: "#9a3412", margin: "3px 0 6px 0", fontStyle: "italic" }}>
                    "{task.employerVerification?.rejectionReason || "Please complete remaining work."}"
                  </p>
                  <span style={{ fontSize: "11px", color: "#ea580c" }}>Please complete the required work and submit for confirmation again.</span>
                </div>
              )}

              {/* PENDING CONFIRMATION INFO BOX */}
              {task.status === "Pending Confirmation" && (
                <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", padding: "10px", borderRadius: "10px", marginBottom: "14px", fontSize: "12px", color: "#166534" }}>
                  <FiClock style={{ verticalAlign: "middle" }} /> <strong>Submitted for confirmation.</strong> Waiting for employer review.
                  {task.completionNote && (
                    <div style={{ marginTop: "4px", fontSize: "11px", color: "#15803d" }}>
                      <em>Note: "{task.completionNote}"</em>
                    </div>
                  )}
                </div>
              )}

              {/* Task Details Summary Block */}
              <div style={{ background: "#f8fafc", padding: "10px 12px", borderRadius: "10px", fontSize: "12px", display: "flex", flexDirection: "column", gap: "5px", marginBottom: "16px" }}>
                <div><FiUser style={{ color: "#00796b" }} /> Employer: <strong>{task.employerName}</strong></div>
                <div><FiClock style={{ color: "#3b82f6" }} /> Due: <strong>{task.dueDate} at {task.dueTime}</strong></div>
                <div><FiMapPin style={{ color: "#22c55e" }} /> Location: {task.location}</div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: "flex", gap: "8px" }}>
                <button
                  className="he-btn he-btn-outline"
                  style={{ flex: 1, padding: "8px", fontSize: "12px" }}
                  onClick={() => {
                    setSelectedTask(task);
                    setHistoryCategoryFilter("All");
                  }}
                >
                  <FiEye /> View Details
                </button>

                {task.status === "Assigned" && (
                  <button
                    className="he-btn he-btn-primary"
                    style={{ flex: 1, padding: "8px", fontSize: "12px" }}
                    onClick={() => handleStartTask(task.id)}
                  >
                    <FiPlay /> Start Task
                  </button>
                )}

                {task.status === "In Progress" && (
                  <button
                    className="he-btn he-btn-primary"
                    style={{ flex: 1, padding: "8px", fontSize: "12px", background: "#15803d" }}
                    onClick={() => {
                      setCompleteModalTask(task);
                      setCompletionNote("");
                    }}
                  >
                    <FiCheckCircle /> Mark as Done
                  </button>
                )}

                {task.status === "Reassigned" && (
                  <button
                    className="he-btn he-btn-primary"
                    style={{ flex: 1, padding: "8px", fontSize: "12px", background: "#ea580c" }}
                    onClick={() => handleResumeTask(task.id)}
                  >
                    <FiRotateCcw /> Resume Task
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MODAL 1: Mark Task Done & Submit Completion Note Modal */}
      {completeModalTask && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: "480px", padding: "20px 24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
              <h3 style={{ fontSize: "18px", fontWeight: 700 }}>Complete Task</h3>
              <FiX style={{ cursor: "pointer", fontSize: "18px" }} onClick={() => setCompleteModalTask(null)} />
            </div>

            <form onSubmit={handleCompleteSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={{ background: "#f8fafc", padding: "12px 14px", borderRadius: "10px", border: "1px solid #e2e8f0" }}>
                <strong style={{ fontSize: "14px", color: "#0f172a" }}>Task:</strong>
                <p style={{ fontSize: "13px", color: "#00796b", margin: "2px 0 0 0", fontWeight: 700 }}>{completeModalTask.title}</p>
                <span style={{ fontSize: "11px", color: "#64748b" }}>Employer: {completeModalTask.employerName}</span>
              </div>

              <div>
                <label style={{ fontSize: "12px", fontWeight: 700, color: "#334155", display: "block", marginBottom: "4px" }}>
                  Completion Note (Optional)
                </label>
                <textarea
                  rows="3"
                  placeholder="Example: Guest room cleaned, bedsheets changed, and room prepared for visitors."
                  value={completionNote}
                  onChange={(e) => setCompletionNote(e.target.value)}
                  className="select-field"
                  style={{ padding: "8px 12px", fontSize: "13px" }}
                />
                <span style={{ fontSize: "11px", color: "#64748b", marginTop: "4px", display: "block" }}>
                  This note will be submitted to the employer for review and added to task history.
                </span>
              </div>

              <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end", marginTop: "6px" }}>
                <button
                  type="button"
                  className="he-btn he-btn-outline"
                  style={{ padding: "8px 16px", fontSize: "13px" }}
                  onClick={() => setCompleteModalTask(null)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="he-btn he-btn-primary"
                  style={{ padding: "8px 16px", fontSize: "13px", background: "#15803d" }}
                >
                  Submit for Confirmation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: Task Details & Immutable History Log Modal */}
      {selectedTask && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: "600px", padding: "20px 24px", maxHeight: "90vh", overflowY: "auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span className="he-badge he-badge-primary">{selectedTask.id}</span>
                <h3 style={{ fontSize: "18px", fontWeight: 700 }}>Task Details</h3>
              </div>
              <FiX style={{ cursor: "pointer", fontSize: "18px" }} onClick={() => setSelectedTask(null)} />
            </div>

            {/* Overview Card */}
            <div style={{ background: "#f8fafc", padding: "16px", borderRadius: "14px", marginBottom: "16px", border: "1px solid #cbd5e1" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "6px" }}>
                <h4 style={{ fontSize: "16px", fontWeight: 800, color: "#0f172a" }}>{selectedTask.title}</h4>
                <span className={`he-badge ${
                  selectedTask.status === "Completed" ? "he-badge-success" :
                  selectedTask.status === "Pending Confirmation" ? "he-badge-primary" :
                  selectedTask.status === "Reassigned" ? "he-badge-danger" : "he-badge-info"
                }`}>
                  {selectedTask.status}
                </span>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", fontSize: "13px", marginBottom: "10px" }}>
                <p><strong>Employer:</strong> {selectedTask.employerName}</p>
                <p><strong>Assigned To:</strong> {selectedTask.employeeName}</p>
                <p><strong>Priority:</strong> {selectedTask.priority}</p>
                <p><strong>Due:</strong> {selectedTask.dueDate} at {selectedTask.dueTime}</p>
                <p style={{ gridColumn: "span 2" }}><strong>Location:</strong> {selectedTask.location}</p>
              </div>

              <div style={{ background: "#ffffff", padding: "10px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", fontSize: "13px" }}>
                <strong style={{ color: "#334155" }}>Description:</strong>
                <p style={{ color: "#64748b", margin: "2px 0 0 0" }}>{selectedTask.description}</p>
                {selectedTask.notes && (
                  <p style={{ color: "#00796b", margin: "6px 0 0 0", fontSize: "12px" }}>
                    <strong>Special Notes:</strong> {selectedTask.notes}
                  </p>
                )}
              </div>
            </div>

            {/* EMPLOYEE PROGRESS STEPPER */}
            <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", padding: "16px", borderRadius: "14px", marginBottom: "16px" }}>
              <h4 style={{ fontSize: "13px", fontWeight: 700, color: "#334155", marginBottom: "12px" }}>Employee Work Lifecycle Progress</h4>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative" }}>
                {/* Connecting Line */}
                <div style={{ position: "absolute", top: "14px", left: "10%", right: "10%", height: "2px", background: "#e2e8f0", zIndex: 0 }} />

                {[
                  { step: 1, label: "Assigned" },
                  { step: 2, label: "In Progress" },
                  { step: 3, label: "Submitted" },
                  { step: 4, label: "Confirmed" }
                ].map((s) => {
                  const state = getStepState(selectedTask, s.step);
                  return (
                    <div key={s.step} style={{ display: "flex", flexDirection: "column", alignItems: "center", zIndex: 1, background: "#fff", padding: "0 6px" }}>
                      <div
                        style={{
                          width: "28px",
                          height: "28px",
                          borderRadius: "50%",
                          background: state.done ? "#22c55e" : state.isReassigned ? "#ea580c" : state.active ? "#3b82f6" : "#cbd5e1",
                          color: "#fff",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "12px",
                          fontWeight: 700
                        }}
                      >
                        {state.done ? <FiCheck /> : state.isReassigned ? "✕" : s.step}
                      </div>
                      <span style={{ fontSize: "11px", fontWeight: 600, color: state.done || state.active ? "#0f172a" : "#94a3b8", marginTop: "4px" }}>
                        {s.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* EMPLOYER REJECTION REASON ALERT (IF REASSIGNED) */}
            {selectedTask.status === "Reassigned" && (
              <div style={{ background: "#fff7ed", border: "1px solid #ffedd5", padding: "14px", borderRadius: "12px", marginBottom: "16px" }}>
                <strong style={{ fontSize: "13px", color: "#c2410c", display: "block", marginBottom: "4px" }}>
                  <FiRotateCcw style={{ verticalAlign: "middle" }} /> Employer Rejection Feedback:
                </strong>
                <p style={{ fontSize: "13px", color: "#9a3412", margin: 0, fontStyle: "italic" }}>
                  "{selectedTask.employerVerification?.rejectionReason || "Work required changes."}"
                </p>
                <span style={{ fontSize: "11px", color: "#ea580c", display: "block", marginTop: "4px" }}>
                  Rejected by {selectedTask.employerVerification?.rejectedBy || "Employer"} on {selectedTask.employerVerification?.rejectedAt || "Recently"}.
                </span>
              </div>
            )}

            {/* IMMUTABLE TASK HISTORY TIMELINE */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
                <h4 style={{ fontSize: "14px", fontWeight: 700, color: "#0f172a" }}>Task History (Immutable Record)</h4>
                <select
                  value={historyCategoryFilter}
                  onChange={(e) => setHistoryCategoryFilter(e.target.value)}
                  className="select-field"
                  style={{ padding: "4px 8px", fontSize: "11px" }}
                >
                  <option value="All">All Events</option>
                  <option value="assignment">Assignments</option>
                  <option value="status_change">Status Changes</option>
                  <option value="completion">Completions</option>
                  <option value="rejection">Rejections</option>
                  <option value="reassignment">Reassignments</option>
                  <option value="confirmation">Confirmations</option>
                </select>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "10px", borderLeft: "2px solid #e2e8f0", paddingLeft: "14px", marginLeft: "6px" }}>
                {selectedTask.history
                  .filter((h) => historyCategoryFilter === "All" || h.category === historyCategoryFilter)
                  .map((h, idx) => (
                    <div key={h.id || idx} style={{ position: "relative", fontSize: "12px" }}>
                      {/* Timeline Dot */}
                      <div
                        style={{
                          position: "absolute",
                          left: "-19px",
                          top: "4px",
                          width: "8px",
                          height: "8px",
                          borderRadius: "50%",
                          background:
                            h.category === "confirmation" ? "#22c55e" :
                            h.category === "rejection" ? "#dc2626" :
                            h.category === "completion" ? "#3b82f6" : "#00796b"
                        }}
                      />
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2px" }}>
                        <strong style={{ color: "#0f172a" }}>{h.action}</strong>
                        <span style={{ color: "#94a3b8", fontSize: "11px" }}>{h.timestamp}</span>
                      </div>
                      <span style={{ color: "#64748b" }}>By: {h.actorName} ({h.actor})</span>
                      {h.note && (
                        <div style={{ background: "#f1f5f9", padding: "6px 10px", borderRadius: "6px", marginTop: "4px", color: "#334155", fontStyle: "italic" }}>
                          "{h.note}"
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            </div>

            {/* Modal Actions */}
            <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end", marginTop: "20px" }}>
              {selectedTask.status === "Assigned" && (
                <button className="he-btn he-btn-primary" style={{ padding: "6px 14px", fontSize: "13px" }} onClick={() => { handleStartTask(selectedTask.id); setSelectedTask(null); }}>
                  <FiPlay /> Start Task
                </button>
              )}
              {selectedTask.status === "In Progress" && (
                <button className="he-btn he-btn-primary" style={{ padding: "6px 14px", fontSize: "13px", background: "#15803d" }} onClick={() => { setCompleteModalTask(selectedTask); setSelectedTask(null); }}>
                  <FiCheckCircle /> Mark as Done
                </button>
              )}
              {selectedTask.status === "Reassigned" && (
                <button className="he-btn he-btn-primary" style={{ padding: "6px 14px", fontSize: "13px", background: "#ea580c" }} onClick={() => { handleResumeTask(selectedTask.id); setSelectedTask(null); }}>
                  <FiRotateCcw /> Resume Task
                </button>
              )}
              <button className="he-btn he-btn-outline" style={{ padding: "6px 14px", fontSize: "13px" }} onClick={() => setSelectedTask(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
