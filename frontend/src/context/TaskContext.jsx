// frontend/src/context/TaskContext.jsx
import React, { createContext, useContext, useState, useEffect } from "react";
import { initialTasks, initialNotifications } from "../data/mockData";

const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem("homeease_tasks");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error("Failed to load tasks from localStorage:", e);
    }
    return initialTasks;
  });

  const [notifications, setNotifications] = useState(() => {
    try {
      const saved = localStorage.getItem("homeease_notifications");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch (e) {
      console.error("Failed to load notifications from localStorage:", e);
    }
    return initialNotifications;
  });

  useEffect(() => {
    try {
      localStorage.setItem("homeease_tasks", JSON.stringify(tasks));
    } catch (e) {
      console.error("Failed to save tasks to localStorage:", e);
    }
  }, [tasks]);

  useEffect(() => {
    try {
      localStorage.setItem("homeease_notifications", JSON.stringify(notifications));
    } catch (e) {
      console.error("Failed to save notifications to localStorage:", e);
    }
  }, [notifications]);

  const getFormattedTimestamp = () => {
    const now = new Date();
    const dateStr = now.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
    const timeStr = now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true });
    return `${dateStr} — ${timeStr}`;
  };

  const addNotification = ({ title, message, userRole = "all", taskId = null }) => {
    const newNotif = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      title,
      message,
      userRole,
      taskId,
      date: "Just now",
      read: false,
      timestamp: getFormattedTimestamp()
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  // Helper to add history entry safely
  const createHistoryEntry = (action, actor, actorName, category, note = "") => ({
    id: `HIST-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    timestamp: getFormattedTimestamp(),
    action,
    actor,
    actorName,
    category,
    note
  });

  // 1. Assign New Task
  const assignTask = (taskForm, hiredEmployees) => {
    const selectedEmp = hiredEmployees.find((e) => e.id === Number(taskForm.employeeId));
    if (!selectedEmp) return null;

    const timestamp = getFormattedTimestamp();
    const taskId = `TSK-${Math.floor(1000 + Math.random() * 9000)}`;

    const newTask = {
      id: taskId,
      title: taskForm.title,
      description: taskForm.description || "",
      employerId: "EMP-001",
      employerName: "Ahmed Ali",
      employeeId: selectedEmp.id,
      employeeName: selectedEmp.name,
      employeeRole: selectedEmp.role,
      priority: taskForm.priority || "Normal",
      status: "Assigned",
      dueDate: taskForm.dueDate || new Date().toISOString().split("T")[0],
      dueTime: taskForm.dueTime || "05:00 PM",
      location: taskForm.location || "Main Residence (Sector F-7/2, Islamabad)",
      notes: taskForm.notes || "",
      createdAt: timestamp,
      completedAt: null,
      completionNote: "",
      employerVerification: {
        status: "pending",
        confirmedAt: null,
        confirmedBy: null,
        rejectedAt: null,
        rejectedBy: null,
        rejectionReason: null
      },
      history: [
        createHistoryEntry(`Task assigned to ${selectedEmp.name}`, "employer", "Ahmed Ali", "assignment"),
        createHistoryEntry("Task created by employer", "employer", "Ahmed Ali", "creation")
      ]
    };

    setTasks((prev) => [newTask, ...prev]);

    addNotification({
      title: "New Task Assigned",
      message: `You have been assigned a new task: "${newTask.title}" due ${newTask.dueDate}.`,
      userRole: "employee",
      taskId: newTask.id
    });

    return newTask;
  };

  // 2. Employee Start Task
  const startTask = (taskId, actorName = "Fatima Bibi") => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== taskId) return t;
        const entry = createHistoryEntry("Employee started task", "employee", actorName, "status_change");
        return {
          ...t,
          status: "In Progress",
          history: [entry, ...t.history]
        };
      })
    );

    const task = tasks.find((t) => t.id === taskId);
    addNotification({
      title: "Employee Started Task",
      message: `${actorName} started working on "${task?.title || taskId}".`,
      userRole: "employer",
      taskId
    });
  };

  // 3. Employee Mark Task as Done
  const submitTaskDone = (taskId, completionNote = "", actorName = "Fatima Bibi") => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== taskId) return t;
        const entry = createHistoryEntry("Employee marked task as Done", "employee", actorName, "completion", completionNote);
        return {
          ...t,
          status: "Pending Confirmation",
          completionNote: completionNote || t.completionNote || "Work completed.",
          employerVerification: {
            ...t.employerVerification,
            status: "pending"
          },
          history: [entry, ...t.history]
        };
      })
    );

    const task = tasks.find((t) => t.id === taskId);
    addNotification({
      title: "Task Submitted for Confirmation",
      message: `${actorName} completed "${task?.title || taskId}" and requested confirmation.`,
      userRole: "employer",
      taskId
    });
  };

  // 4. Employer Confirm Completion
  const confirmTaskCompletion = (taskId, actorName = "Ahmed Ali") => {
    const timestamp = getFormattedTimestamp();
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== taskId) return t;
        const entry = createHistoryEntry("Employer confirmed completion", "employer", actorName, "confirmation");
        return {
          ...t,
          status: "Completed",
          completedAt: timestamp,
          employerVerification: {
            status: "confirmed",
            confirmedAt: timestamp,
            confirmedBy: actorName,
            rejectedAt: null,
            rejectedBy: null,
            rejectionReason: null
          },
          history: [entry, ...t.history]
        };
      })
    );

    const task = tasks.find((t) => t.id === taskId);
    addNotification({
      title: "Task Completion Confirmed",
      message: `Your completion of "${task?.title || taskId}" has been verified and confirmed by employer.`,
      userRole: "employee",
      taskId
    });
  };

  // 5. Employer Reject Completion
  const rejectTaskCompletion = (taskId, rejectionReason, actorName = "Ahmed Ali") => {
    if (!rejectionReason || !rejectionReason.trim()) {
      return false;
    }

    const timestamp = getFormattedTimestamp();
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== taskId) return t;

        const rejectEntry = createHistoryEntry("Employer rejected completion", "employer", actorName, "rejection", rejectionReason.trim());
        const reassignEntry = createHistoryEntry(`Task reassigned to ${t.employeeName}`, "employer", actorName, "reassignment");

        return {
          ...t,
          status: "Reassigned",
          employerVerification: {
            status: "rejected",
            confirmedAt: null,
            confirmedBy: null,
            rejectedAt: timestamp,
            rejectedBy: actorName,
            rejectionReason: rejectionReason.trim()
          },
          history: [reassignEntry, rejectEntry, ...t.history]
        };
      })
    );

    const task = tasks.find((t) => t.id === taskId);
    addNotification({
      title: "Task Completion Rejected",
      message: `Employer rejected completion for "${task?.title || taskId}". Reason: "${rejectionReason.trim()}". Task reassigned.`,
      userRole: "employee",
      taskId
    });

    return true;
  };

  // 6. Employee Resume Task
  const resumeTask = (taskId, actorName = "Fatima Bibi") => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== taskId) return t;
        const entry = createHistoryEntry("Employee resumed task work", "employee", actorName, "status_change");
        return {
          ...t,
          status: "In Progress",
          history: [entry, ...t.history]
        };
      })
    );

    const task = tasks.find((t) => t.id === taskId);
    addNotification({
      title: "Task Resumed",
      message: `${actorName} resumed working on reassigned task "${task?.title || taskId}".`,
      userRole: "employer",
      taskId
    });
  };

  // 7. Employer Cancel Task
  const cancelTask = (taskId, actorName = "Ahmed Ali") => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== taskId) return t;
        const entry = createHistoryEntry("Task cancelled by employer", "employer", actorName, "cancellation");
        return {
          ...t,
          status: "Cancelled",
          history: [entry, ...t.history]
        };
      })
    );
  };

  // 8. Employer Edit Task Details
  const editTask = (taskId, updatedFields, actorName = "Ahmed Ali") => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== taskId) return t;
        const entry = createHistoryEntry("Task details updated by employer", "employer", actorName, "status_change");
        return {
          ...t,
          ...updatedFields,
          history: [entry, ...t.history]
        };
      })
    );
  };

  // Reset Tasks to Defaults (for testing/demo reset)
  const resetTasks = () => {
    setTasks(initialTasks);
    setNotifications(initialNotifications);
    localStorage.removeItem("homeease_tasks");
    localStorage.removeItem("homeease_notifications");
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        notifications,
        assignTask,
        startTask,
        submitTaskDone,
        confirmTaskCompletion,
        rejectTaskCompletion,
        resumeTask,
        cancelTask,
        editTask,
        resetTasks,
        addNotification
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTask = () => useContext(TaskContext);
