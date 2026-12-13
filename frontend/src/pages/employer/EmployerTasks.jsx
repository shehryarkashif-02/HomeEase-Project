// frontend/src/pages/employer/EmployerTasks.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTask } from "../../context/TaskContext";
import { useToast } from "../../context/ToastContext";
import { initialHiredEmployees } from "../../data/mockData";
import {
  FiCheckSquare,
  FiPlusCircle,
  FiClock,
  FiAlertTriangle,
  FiCheckCircle,
  FiXCircle,
  FiSearch,
  FiFilter,
  FiUser,
  FiMapPin,
  FiFileText,
  FiEdit,
  FiEye,
  FiTrash2,
  FiX,
  FiCalendar,
  FiActivity,
  FiRotateCcw,
  FiAlertCircle,
  FiCheck
} from "react-icons/fi";
import "../../styles/dashboard.css";

export default function EmployerTasks() {
  const { showToast } = useToast();
  const {
    tasks,
    assignTask,
    confirmTaskCompletion,
    rejectTaskCompletion,
    cancelTask,
    editTask
  } = useTask();

  const [hiredEmployees] = useState(initialHiredEmployees);

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All"); // "All", "Pending Confirmation", "Assigned", "In Progress", "Completed", "Reassigned", "Overdue", "Cancelled"
  const [employeeFilter, setEmployeeFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  // Modals
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [editTaskModal, setEditTaskModal] = useState(null);
  const [cancelConfirmModal, setCancelConfirmModal] = useState(null);

  // Confirmation & Rejection Modals
  const [confirmModalTask, setConfirmModalTask] = useState(null);
  const [rejectModalTask, setRejectModalTask] = useState(null);
  const [rejectionReason, setRejectionReason] = useState("");
  const [rejectionError, setRejectionError] = useState("");

  // History Category Filter in details modal
  const [historyCategoryFilter, setHistoryCategoryFilter] = useState("All");

  // Compact Form State for Assigning Task
  const [taskForm, setTaskForm] = useState({
    title: "",
    description: "",
    employeeId: hiredEmployees[0]?.id || 101,
    priority: "Normal",
    dueDate: new Date().toISOString().split("T")[0],
    dueTime: "05:00 PM",
    location: "Main Residence (Sector F-7/2, Islamabad)",
    notes: ""
  });

  // Dynamic Metrics
  const totalTasks = tasks.length;
  const pendingConfirmationCount = tasks.filter((t) => t.status === "Pending Confirmation").length;
  const assignedCount = tasks.filter((t) => t.status === "Assigned").length;
  const inProgressCount = tasks.filter((t) => t.status === "In Progress").length;
  const reassignedCount = tasks.filter((t) => t.status === "Reassigned").length;
  const completedCount = tasks.filter((t) => t.status === "Completed").length;
  const overdueCount = tasks.filter((t) => t.status === "Overdue").length;

  // Filter Engine
  const filteredTasks = tasks.filter((t) => {
    const matchesSearch =
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.employeeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === "All" || t.status === statusFilter;
    const matchesEmployee = employeeFilter === "All" || t.employeeName === employeeFilter;
    const matchesPriority = priorityFilter === "All" || t.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesEmployee && matchesPriority;
  });

  // Handle Create Task Submit
  const handleAssignTaskSubmit = (e) => {
    e.preventDefault();
    if (!taskForm.title.trim()) {
      showToast("Please enter a task title.", "error");
      return;
    }

    const newTask = assignTask(taskForm, hiredEmployees);
    if (newTask) {
      showToast(`Task assigned successfully to ${newTask.employeeName}!`, "success");
      setShowAssignModal(false);
      setTaskForm({
        title: "",
        description: "",
        employeeId: hiredEmployees[0]?.id || 101,
        priority: "Normal",
        dueDate: new Date().toISOString().split("T")[0],
        dueTime: "05:00 PM",
        location: "Main Residence (Sector F-7/2, Islamabad)",
        notes: ""
      });
    }
  };

  // Handle Employer Confirm Completion Submit
  const handleConfirmSubmit = () => {
    if (!confirmModalTask) return;
    confirmTaskCompletion(confirmModalTask.id, "Ahmed Ali");
    showToast("Task completion confirmed successfully.", "success");
    setConfirmModalTask(null);
    if (selectedTask && selectedTask.id === confirmModalTask.id) {
      setSelectedTask(null);
    }
  };

  // Handle Employer Reject Completion Submit
  const handleRejectSubmit = (e) => {
    e.preventDefault();
    if (!rejectModalTask) return;

    if (!rejectionReason || !rejectionReason.trim()) {
      setRejectionError("Please provide a reason for rejecting the task completion.");
      return;
    }

    const success = rejectTaskCompletion(rejectModalTask.id, rejectionReason, "Ahmed Ali");
    if (success) {
      showToast("Task completion rejected and reassigned to employee.", "info");
      setRejectModalTask(null);
      setRejectionReason("");
      setRejectionError("");
      if (selectedTask && selectedTask.id === rejectModalTask.id) {
        setSelectedTask(null);
      }
    }
  };

  // Handle Edit Task Save
  const handleEditTaskSubmit = (e) => {
    e.preventDefault();
    if (!editTaskModal) return;

    editTask(editTaskModal.id, {
      title: editTaskModal.title,
      description: editTaskModal.description,
      priority: editTaskModal.priority,
      dueDate: editTaskModal.dueDate,
      dueTime: editTaskModal.dueTime,
      location: editTaskModal.location,
      notes: editTaskModal.notes
    }, "Ahmed Ali");

    showToast(`Task #${editTaskModal.id} updated successfully!`, "success");
    setEditTaskModal(null);
  };

  // Handle Cancel Task Submit
  const handleCancelTask = () => {
    if (!cancelConfirmModal) return;
    cancelTask(cancelConfirmModal.id, "Ahmed Ali");
    showToast(`Task #${cancelConfirmModal.id} has been cancelled.`, "info");
    setCancelConfirmModal(null);
    if (selectedTask && selectedTask.id === cancelConfirmModal.id) {
      setSelectedTask(null);
    }
  };

  return (
    <div className="dashboard-content">
      {/* Top Banner */}
      <motion.div
        className="dash-welcome-banner"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div>
          <h2>Task Assignment & Work Management</h2>
          <p>Assign tasks, review employee work submissions, and verify task completion.</p>
        </div>
        <button className="he-btn he-btn-primary" onClick={() => setShowAssignModal(true)}>
          <FiPlusCircle /> Assign New Task
        </button>
      </motion.div>

      {/* Summary Metrics Row */}
      <div className="metrics-grid">
        <div className="metric-card-modern">
          <div className="mc-icon" style={{ backgroundColor: "#e0f2f1", color: "#00796b" }}><FiCheckSquare /></div>
          <div><span className="mc-title">Total Tasks</span><h3 className="mc-val">{totalTasks}</h3></div>
        </div>

        <div className="metric-card-modern" style={{ border: pendingConfirmationCount > 0 ? "2px solid #6366f1" : "none" }}>
          <div className="mc-icon" style={{ backgroundColor: "#e0e7ff", color: "#4338ca" }}><FiClock /></div>
          <div>
            <span className="mc-title">Pending Review</span>
            <h3 className="mc-val" style={{ color: "#4338ca" }}>{pendingConfirmationCount}</h3>
          </div>
        </div>

        <div className="metric-card-modern">
          <div className="mc-icon" style={{ backgroundColor: "#dbeafe", color: "#1d4ed8" }}><FiUser /></div>
          <div><span className="mc-title">Assigned</span><h3 className="mc-val">{assignedCount}</h3></div>
        </div>

        <div className="metric-card-modern">
          <div className="mc-icon" style={{ backgroundColor: "#fef3c7", color: "#b45309" }}><FiActivity /></div>
          <div><span className="mc-title">In Progress</span><h3 className="mc-val">{inProgressCount}</h3></div>
        </div>

        <div className="metric-card-modern">
          <div className="mc-icon" style={{ backgroundColor: "#ffedd5", color: "#c2410c" }}><FiRotateCcw /></div>
          <div><span className="mc-title">Reassigned</span><h3 className="mc-val" style={{ color: "#c2410c" }}>{reassignedCount}</h3></div>
        </div>

        <div className="metric-card-modern">
          <div className="mc-icon" style={{ backgroundColor: "#dcfce7", color: "#15803d" }}><FiCheckCircle /></div>
          <div><span className="mc-title">Completed</span><h3 className="mc-val">{completedCount}</h3></div>
        </div>

        <div className="metric-card-modern">
          <div className="mc-icon" style={{ backgroundColor: "#fee2e2", color: "#dc2626" }}><FiAlertTriangle /></div>
          <div><span className="mc-title">Overdue</span><h3 className="mc-val" style={{ color: "#dc2626" }}>{overdueCount}</h3></div>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="dash-card" style={{ padding: "14px 20px", marginBottom: "20px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1.2fr 1fr 1fr", gap: "12px" }}>
          {/* Search Box */}
          <div style={{ position: "relative" }}>
            <FiSearch style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "#94a3b8" }} />
            <input
              type="text"
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="select-field"
              style={{ paddingLeft: "36px", width: "100%", padding: "7px 12px 7px 36px", fontSize: "13px" }}
            />
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="select-field"
            style={{ padding: "7px 12px", fontSize: "13px", fontWeight: statusFilter === "Pending Confirmation" ? 700 : 400 }}
          >
            <option value="All">All Statuses</option>
            <option value="Pending Confirmation">⚠️ Pending Confirmation ({pendingConfirmationCount})</option>
            <option value="Assigned">Assigned ({assignedCount})</option>
            <option value="In Progress">In Progress ({inProgressCount})</option>
            <option value="Reassigned">Reassigned ({reassignedCount})</option>
            <option value="Completed">Completed ({completedCount})</option>
            <option value="Overdue">Overdue ({overdueCount})</option>
            <option value="Cancelled">Cancelled</option>
          </select>

          {/* Employee Filter */}
          <select
            value={employeeFilter}
            onChange={(e) => setEmployeeFilter(e.target.value)}
            className="select-field"
            style={{ padding: "7px 12px", fontSize: "13px" }}
          >
            <option value="All">All Hired Staff</option>
            {hiredEmployees.map((emp) => (
              <option key={emp.id} value={emp.name}>
                {emp.name} ({emp.role})
              </option>
            ))}
          </select>

          {/* Priority Filter */}
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="select-field"
            style={{ padding: "7px 12px", fontSize: "13px" }}
          >
            <option value="All">All Priorities</option>
            <option value="Low">Low</option>
            <option value="Normal">Normal</option>
            <option value="High">High</option>
            <option value="Urgent">Urgent</option>
          </select>
        </div>
      </div>

      {/* SECTION: DEDICATED PENDING CONFIRMATION HIGHLIGHT BLOCK */}
      {statusFilter === "Pending Confirmation" || pendingConfirmationCount > 0 ? (
        <div className="dash-card" style={{ marginBottom: "24px", border: "1px solid #c7d2fe", background: "#f5f3ff" }}>
          <div className="dash-card-header">
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <FiClock style={{ color: "#4338ca", fontSize: "20px" }} />
              <div>
                <h3 style={{ color: "#3730a3", fontSize: "16px" }}>Pending Confirmation ({pendingConfirmationCount})</h3>
                <p style={{ fontSize: "12px", color: "#4f46e5", margin: 0 }}>
                  Employees have marked these tasks as Done. Review the work and Confirm or Reject.
                </p>
              </div>
            </div>
          </div>

          {tasks.filter((t) => t.status === "Pending Confirmation").length === 0 ? (
            <p style={{ color: "#64748b", fontSize: "13px", padding: "10px 0" }}>No tasks are currently pending confirmation.</p>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "16px" }}>
              {tasks
                .filter((t) => t.status === "Pending Confirmation")
                .map((task) => (
                  <div
                    key={task.id}
                    style={{
                      background: "#ffffff",
                      borderRadius: "12px",
                      padding: "16px",
                      border: "1px solid #ddd6fe",
                      boxShadow: "0 2px 8px rgba(99, 102, 241, 0.08)"
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                      <span className="he-badge he-badge-primary">Submitted for Review</span>
                      <span style={{ fontSize: "11px", color: "#64748b" }}>{task.id}</span>
                    </div>

                    <h4 style={{ fontSize: "15px", fontWeight: 700, color: "#0f172a", marginBottom: "4px" }}>{task.title}</h4>
                    <p style={{ fontSize: "12px", color: "#475569", marginBottom: "10px" }}>
                      Employee: <strong>{task.employeeName}</strong> ({task.employeeRole})
                    </p>

                    {/* Completion Note Box */}
                    <div style={{ background: "#f8fafc", padding: "10px", borderRadius: "8px", border: "1px solid #e2e8f0", marginBottom: "12px" }}>
                      <strong style={{ fontSize: "11px", color: "#4338ca", display: "block" }}>Employee Completion Note:</strong>
                      <p style={{ fontSize: "12px", color: "#334155", margin: "2px 0 0 0", fontStyle: "italic" }}>
                        "{task.completionNote || "Task marked done by employee."}"
                      </p>
                    </div>

                    <div style={{ display: "flex", gap: "10px" }}>
                      <button
                        className="he-btn he-btn-primary"
                        style={{ flex: 1, padding: "7px", fontSize: "12px", background: "#15803d" }}
                        onClick={() => setConfirmModalTask(task)}
                      >
                        <FiCheckCircle /> ✓ Confirm
                      </button>
                      <button
                        className="he-btn he-btn-danger"
                        style={{ flex: 1, padding: "7px", fontSize: "12px" }}
                        onClick={() => {
                          setRejectModalTask(task);
                          setRejectionReason("");
                          setRejectionError("");
                        }}
                      >
                        <FiXCircle /> ✕ Reject
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      ) : null}

      {/* Main Task List Table */}
      <div className="dash-card">
        <div className="dash-card-header">
          <h3>Assigned Work Tasks ({filteredTasks.length})</h3>
        </div>

        <div className="table-responsive">
          <table className="he-table">
            <thead>
              <tr>
                <th>Task Title & Ref</th>
                <th>Assigned Staff</th>
                <th>Priority</th>
                <th>Due Date & Time</th>
                <th>Location</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTasks.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{ textAlign: "center", padding: "30px", color: "#64748b" }}>
                    No tasks match your search or filter criteria.
                  </td>
                </tr>
              ) : (
                filteredTasks.map((task) => (
                  <tr key={task.id} style={{ background: task.status === "Pending Confirmation" ? "#f5f3ff" : task.status === "Overdue" ? "#fff5f5" : "inherit" }}>
                    <td>
                      <strong style={{ fontSize: "14px", display: "block" }}>{task.title}</strong>
                      <span style={{ fontSize: "11px", color: "#64748b" }}>{task.id} • Created: {task.createdAt}</span>
                    </td>
                    <td>
                      <strong style={{ fontSize: "14px" }}>{task.employeeName}</strong>
                      <span style={{ fontSize: "11px", color: "#64748b", display: "block" }}>{task.employeeRole}</span>
                    </td>
                    <td>
                      <span className={`he-badge ${
                        task.priority === "Urgent" ? "he-badge-danger" :
                        task.priority === "High" ? "he-badge-warning" : "he-badge-info"
                      }`}>
                        {task.priority.toUpperCase()}
                      </span>
                    </td>
                    <td>
                      <span style={{ color: task.status === "Overdue" ? "#dc2626" : "#334155", fontWeight: 600, fontSize: "13px" }}>
                        <FiClock style={{ verticalAlign: "middle" }} /> {task.dueDate} • {task.dueTime}
                      </span>
                    </td>
                    <td>
                      <span style={{ fontSize: "12px", color: "#475569" }}>
                        <FiMapPin style={{ color: "#00796b" }} /> {task.location}
                      </span>
                    </td>
                    <td>
                      <span className={`he-badge ${
                        task.status === "Completed" ? "he-badge-success" :
                        task.status === "Pending Confirmation" ? "he-badge-primary" :
                        task.status === "In Progress" ? "he-badge-info" :
                        task.status === "Reassigned" ? "he-badge-danger" :
                        task.status === "Overdue" ? "he-badge-danger" :
                        task.status === "Cancelled" ? "he-badge-secondary" : "he-badge-warning"
                      }`}>
                        {task.status.toUpperCase()}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: "6px" }}>
                        {task.status === "Pending Confirmation" ? (
                          <button
                            className="he-btn he-btn-primary"
                            style={{ padding: "4px 10px", fontSize: "12px" }}
                            onClick={() => {
                              setSelectedTask(task);
                              setHistoryCategoryFilter("All");
                            }}
                          >
                            Review
                          </button>
                        ) : (
                          <button
                            className="he-btn he-btn-outline"
                            style={{ padding: "4px 10px", fontSize: "12px" }}
                            onClick={() => {
                              setSelectedTask(task);
                              setHistoryCategoryFilter("All");
                            }}
                          >
                            <FiEye /> View
                          </button>
                        )}

                        {task.status !== "Completed" && task.status !== "Cancelled" && (
                          <>
                            <button className="he-btn he-btn-outline" style={{ padding: "4px 10px", fontSize: "12px" }} onClick={() => setEditTaskModal(task)}>
                              <FiEdit />
                            </button>
                            <button className="he-btn he-btn-danger" style={{ padding: "4px 10px", fontSize: "12px" }} onClick={() => setCancelConfirmModal(task)}>
                              <FiXCircle />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL 1: Assign New Task Modal */}
      {showAssignModal && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: "500px", padding: "20px 24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
              <h3 style={{ fontSize: "18px", fontWeight: 700 }}>Assign New Task</h3>
              <FiX style={{ cursor: "pointer", fontSize: "18px" }} onClick={() => setShowAssignModal(false)} />
            </div>

            <form onSubmit={handleAssignTaskSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <div>
                <label style={{ fontSize: "12px", fontWeight: 700, color: "#334155", display: "block", marginBottom: "3px" }}>Task Title *</label>
                <input
                  type="text"
                  placeholder="e.g. Deep Clean Guest Bedroom"
                  value={taskForm.title}
                  onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
                  required
                  className="select-field"
                  style={{ padding: "7px 12px", fontSize: "13px" }}
                />
              </div>

              <div>
                <label style={{ fontSize: "12px", fontWeight: 700, color: "#334155", display: "block", marginBottom: "3px" }}>Assign To Hired Staff *</label>
                <select
                  value={taskForm.employeeId}
                  onChange={(e) => setTaskForm({ ...taskForm, employeeId: Number(e.target.value) })}
                  className="select-field"
                  style={{ padding: "7px 12px", fontSize: "13px" }}
                  required
                >
                  {hiredEmployees.map((emp) => (
                    <option key={emp.id} value={emp.id}>
                      {emp.name} — {emp.role} (Active Contract)
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px" }}>
                <div>
                  <label style={{ fontSize: "11px", fontWeight: 700, color: "#334155", display: "block", marginBottom: "3px" }}>Priority</label>
                  <select
                    value={taskForm.priority}
                    onChange={(e) => setTaskForm({ ...taskForm, priority: e.target.value })}
                    className="select-field"
                    style={{ padding: "6px 8px", fontSize: "12px" }}
                  >
                    <option value="Low">Low</option>
                    <option value="Normal">Normal</option>
                    <option value="High">High</option>
                    <option value="Urgent">Urgent</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: "11px", fontWeight: 700, color: "#334155", display: "block", marginBottom: "3px" }}>Due Date</label>
                  <input
                    type="date"
                    value={taskForm.dueDate}
                    onChange={(e) => setTaskForm({ ...taskForm, dueDate: e.target.value })}
                    required
                    className="select-field"
                    style={{ padding: "6px 8px", fontSize: "12px" }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: "11px", fontWeight: 700, color: "#334155", display: "block", marginBottom: "3px" }}>Due Time</label>
                  <input
                    type="text"
                    placeholder="05:00 PM"
                    value={taskForm.dueTime}
                    onChange={(e) => setTaskForm({ ...taskForm, dueTime: e.target.value })}
                    className="select-field"
                    style={{ padding: "6px 8px", fontSize: "12px" }}
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: "12px", fontWeight: 700, color: "#334155", display: "block", marginBottom: "3px" }}>Work Location</label>
                <input
                  type="text"
                  placeholder="Main Residence (Sector F-7/2, Islamabad)"
                  value={taskForm.location}
                  onChange={(e) => setTaskForm({ ...taskForm, location: e.target.value })}
                  className="select-field"
                  style={{ padding: "7px 12px", fontSize: "13px" }}
                />
              </div>

              <div>
                <label style={{ fontSize: "12px", fontWeight: 700, color: "#334155", display: "block", marginBottom: "3px" }}>Task Description</label>
                <textarea
                  rows="2"
                  placeholder="Instructions for the helper..."
                  value={taskForm.description}
                  onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })}
                  className="select-field"
                  style={{ padding: "7px 12px", fontSize: "13px" }}
                />
              </div>

              <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end", marginTop: "8px" }}>
                <button type="button" className="he-btn he-btn-outline" style={{ padding: "8px 16px", fontSize: "13px" }} onClick={() => setShowAssignModal(false)}>Cancel</button>
                <button type="submit" className="he-btn he-btn-primary" style={{ padding: "8px 16px", fontSize: "13px" }}>Assign Task</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: Task Details & History Modal */}
      {selectedTask && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: "580px", padding: "20px 24px", maxHeight: "90vh", overflowY: "auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span className="he-badge he-badge-primary">{selectedTask.id}</span>
                <h3 style={{ fontSize: "18px", fontWeight: 700 }}>Task Overview & History</h3>
              </div>
              <FiX style={{ cursor: "pointer", fontSize: "18px" }} onClick={() => setSelectedTask(null)} />
            </div>

            <div style={{ background: "#f8fafc", padding: "16px", borderRadius: "14px", marginBottom: "16px", border: "1px solid #cbd5e1" }}>
              <h4 style={{ fontSize: "16px", fontWeight: 800, color: "#0f172a", marginBottom: "8px" }}>{selectedTask.title}</h4>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "10px", fontSize: "13px" }}>
                <p><strong>Assigned Staff:</strong> {selectedTask.employeeName}</p>
                <p><strong>Status:</strong> <span className="he-badge he-badge-success">{selectedTask.status}</span></p>
                <p><strong>Priority:</strong> {selectedTask.priority}</p>
                <p><strong>Due Time:</strong> {selectedTask.dueDate} • {selectedTask.dueTime}</p>
              </div>

              <div style={{ background: "#ffffff", padding: "10px", borderRadius: "8px", border: "1px solid #e2e8f0", fontSize: "13px" }}>
                <strong style={{ fontSize: "12px", color: "#334155" }}>Description:</strong>
                <p style={{ color: "#64748b", margin: "2px 0 0 0" }}>{selectedTask.description || "No description provided."}</p>
              </div>

              {/* Employee Note Display */}
              {selectedTask.completionNote && (
                <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", padding: "10px", borderRadius: "8px", marginTop: "10px", fontSize: "12px" }}>
                  <strong style={{ color: "#166534" }}>Employee Completion Note:</strong>
                  <p style={{ color: "#15803d", margin: "2px 0 0 0", fontStyle: "italic" }}>"{selectedTask.completionNote}"</p>
                </div>
              )}

              {/* Rejection Reason Display */}
              {selectedTask.employerVerification?.rejectionReason && (
                <div style={{ background: "#fff7ed", border: "1px solid #ffedd5", padding: "10px", borderRadius: "8px", marginTop: "10px", fontSize: "12px" }}>
                  <strong style={{ color: "#c2410c" }}>Rejection Reason:</strong>
                  <p style={{ color: "#9a3412", margin: "2px 0 0 0", fontStyle: "italic" }}>"{selectedTask.employerVerification.rejectionReason}"</p>
                </div>
              )}
            </div>

            {/* EMPLOYER REVIEW ACTIONS IF PENDING */}
            {selectedTask.status === "Pending Confirmation" && (
              <div style={{ background: "#f5f3ff", border: "1px solid #ddd6fe", padding: "14px", borderRadius: "12px", marginBottom: "16px" }}>
                <strong style={{ fontSize: "13px", color: "#3730a3", display: "block", marginBottom: "8px" }}>
                  Employer Review Required
                </strong>
                <div style={{ display: "flex", gap: "10px" }}>
                  <button
                    className="he-btn he-btn-primary"
                    style={{ flex: 1, padding: "8px", fontSize: "13px", background: "#15803d" }}
                    onClick={() => {
                      setConfirmModalTask(selectedTask);
                    }}
                  >
                    <FiCheckCircle /> ✓ Confirm Completion
                  </button>
                  <button
                    className="he-btn he-btn-danger"
                    style={{ flex: 1, padding: "8px", fontSize: "13px" }}
                    onClick={() => {
                      setRejectModalTask(selectedTask);
                      setRejectionReason("");
                      setRejectionError("");
                    }}
                  >
                    <FiXCircle /> ✕ Reject Completion
                  </button>
                </div>
              </div>
            )}

            {/* Immutable History Timeline */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
                <h4 style={{ fontSize: "14px", fontWeight: 700, color: "#0f172a" }}>Task History Log (Immutable)</h4>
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
                  <option value="cancellation">Cancellations</option>
                </select>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "10px", borderLeft: "2px solid #e2e8f0", paddingLeft: "14px", marginLeft: "6px" }}>
                {selectedTask.history
                  .filter((h) => historyCategoryFilter === "All" || h.category === historyCategoryFilter)
                  .map((h, idx) => (
                    <div key={h.id || idx} style={{ position: "relative", fontSize: "12px" }}>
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

            <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end", marginTop: "20px" }}>
              <button className="he-btn he-btn-outline" style={{ padding: "6px 14px", fontSize: "13px" }} onClick={() => setSelectedTask(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: Employer Confirm Completion Modal */}
      {confirmModalTask && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: "440px", padding: "20px 24px" }}>
            <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px", color: "#15803d" }}>
              <FiCheckCircle style={{ verticalAlign: "middle" }} /> Confirm Task Completion?
            </h3>
            <p style={{ color: "#475569", fontSize: "13px", marginBottom: "14px" }}>
              Are you sure you want to confirm that task <strong>"{confirmModalTask.title}"</strong> performed by <strong>{confirmModalTask.employeeName}</strong> has been completed satisfactorily?
            </p>

            {confirmModalTask.completionNote && (
              <div style={{ background: "#f8fafc", padding: "10px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", marginBottom: "16px", fontSize: "12px" }}>
                <strong>Employee Note:</strong> "{confirmModalTask.completionNote}"
              </div>
            )}

            <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
              <button className="he-btn he-btn-outline" style={{ padding: "7px 16px", fontSize: "13px" }} onClick={() => setConfirmModalTask(null)}>
                Cancel
              </button>
              <button className="he-btn he-btn-primary" style={{ padding: "7px 16px", fontSize: "13px", background: "#15803d" }} onClick={handleConfirmSubmit}>
                Confirm Completion
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 4: Employer Reject Task Completion Modal */}
      {rejectModalTask && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: "480px", padding: "20px 24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
              <h3 style={{ fontSize: "18px", fontWeight: 700, color: "#dc2626" }}>Reject Task Completion</h3>
              <FiX style={{ cursor: "pointer", fontSize: "18px" }} onClick={() => setRejectModalTask(null)} />
            </div>

            <form onSubmit={handleRejectSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ background: "#f8fafc", padding: "10px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", fontSize: "13px" }}>
                <p style={{ margin: "0 0 2px 0" }}><strong>Task:</strong> {rejectModalTask.title}</p>
                <p style={{ margin: 0 }}><strong>Employee:</strong> {rejectModalTask.employeeName}</p>
              </div>

              <div>
                <label style={{ fontSize: "12px", fontWeight: 700, color: "#334155", display: "block", marginBottom: "4px" }}>
                  Reason for Rejection *
                </label>
                <textarea
                  rows="3"
                  placeholder="Please explain why the task completion cannot be approved. Example: The guest room was cleaned, but the bedsheets were not changed."
                  value={rejectionReason}
                  onChange={(e) => {
                    setRejectionReason(e.target.value);
                    if (e.target.value.trim()) setRejectionError("");
                  }}
                  className="select-field"
                  style={{ padding: "8px 12px", fontSize: "13px", borderColor: rejectionError ? "#ef4444" : "#cbd5e1" }}
                  required
                />
                {rejectionError && (
                  <span style={{ color: "#ef4444", fontSize: "12px", fontWeight: 600, marginTop: "4px", display: "flex", alignItems: "center", gap: "4px" }}>
                    <FiAlertCircle /> {rejectionError}
                  </span>
                )}
                <span style={{ fontSize: "11px", color: "#64748b", marginTop: "4px", display: "block" }}>
                  This task will be returned & reassigned to {rejectModalTask.employeeName} with your feedback.
                </span>
              </div>

              <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end", marginTop: "8px" }}>
                <button type="button" className="he-btn he-btn-outline" style={{ padding: "8px 16px", fontSize: "13px" }} onClick={() => setRejectModalTask(null)}>
                  Cancel
                </button>
                <button type="submit" className="he-btn he-btn-danger" style={{ padding: "8px 16px", fontSize: "13px" }}>
                  Reject & Reassign
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 5: Edit Task Modal */}
      {editTaskModal && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: "480px", padding: "20px 24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
              <h3 style={{ fontSize: "18px", fontWeight: 700 }}>Edit Task ({editTaskModal.id})</h3>
              <FiX style={{ cursor: "pointer", fontSize: "18px" }} onClick={() => setEditTaskModal(null)} />
            </div>

            <form onSubmit={handleEditTaskSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <div>
                <label style={{ fontSize: "12px", fontWeight: 700, color: "#334155", display: "block", marginBottom: "3px" }}>Task Title</label>
                <input
                  type="text"
                  value={editTaskModal.title}
                  onChange={(e) => setEditTaskModal({ ...editTaskModal, title: e.target.value })}
                  required
                  className="select-field"
                  style={{ padding: "7px 12px", fontSize: "13px" }}
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px" }}>
                <div>
                  <label style={{ fontSize: "11px", fontWeight: 700, color: "#334155", display: "block", marginBottom: "3px" }}>Priority</label>
                  <select
                    value={editTaskModal.priority}
                    onChange={(e) => setEditTaskModal({ ...editTaskModal, priority: e.target.value })}
                    className="select-field"
                    style={{ padding: "6px 8px", fontSize: "12px" }}
                  >
                    <option value="Low">Low</option>
                    <option value="Normal">Normal</option>
                    <option value="High">High</option>
                    <option value="Urgent">Urgent</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: "11px", fontWeight: 700, color: "#334155", display: "block", marginBottom: "3px" }}>Due Date</label>
                  <input
                    type="date"
                    value={editTaskModal.dueDate}
                    onChange={(e) => setEditTaskModal({ ...editTaskModal, dueDate: e.target.value })}
                    className="select-field"
                    style={{ padding: "6px 8px", fontSize: "12px" }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: "11px", fontWeight: 700, color: "#334155", display: "block", marginBottom: "3px" }}>Due Time</label>
                  <input
                    type="text"
                    value={editTaskModal.dueTime}
                    onChange={(e) => setEditTaskModal({ ...editTaskModal, dueTime: e.target.value })}
                    className="select-field"
                    style={{ padding: "6px 8px", fontSize: "12px" }}
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: "12px", fontWeight: 700, color: "#334155", display: "block", marginBottom: "3px" }}>Location</label>
                <input
                  type="text"
                  value={editTaskModal.location}
                  onChange={(e) => setEditTaskModal({ ...editTaskModal, location: e.target.value })}
                  className="select-field"
                  style={{ padding: "7px 12px", fontSize: "13px" }}
                />
              </div>

              <div>
                <label style={{ fontSize: "12px", fontWeight: 700, color: "#334155", display: "block", marginBottom: "3px" }}>Description</label>
                <textarea
                  rows="2"
                  value={editTaskModal.description}
                  onChange={(e) => setEditTaskModal({ ...editTaskModal, description: e.target.value })}
                  className="select-field"
                  style={{ padding: "7px 12px", fontSize: "13px" }}
                />
              </div>

              <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end", marginTop: "6px" }}>
                <button type="button" className="he-btn he-btn-outline" style={{ padding: "7px 14px", fontSize: "13px" }} onClick={() => setEditTaskModal(null)}>Cancel</button>
                <button type="submit" className="he-btn he-btn-primary" style={{ padding: "7px 14px", fontSize: "13px" }}>Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 6: Cancel Task Confirmation Modal */}
      {cancelConfirmModal && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: "420px", padding: "20px 24px" }}>
            <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>Cancel Task?</h3>
            <p style={{ color: "#64748b", fontSize: "13px", marginBottom: "16px" }}>
              Are you sure you want to cancel task <strong>"{cancelConfirmModal.title}"</strong>?
            </p>
            <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
              <button className="he-btn he-btn-outline" style={{ padding: "6px 14px", fontSize: "13px" }} onClick={() => setCancelConfirmModal(null)}>Keep Task</button>
              <button className="he-btn he-btn-danger" style={{ padding: "6px 14px", fontSize: "13px" }} onClick={handleCancelTask}>Cancel Task</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
