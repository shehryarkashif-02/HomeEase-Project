// frontend/src/pages/admin/LeaveManagement.jsx
// Phase 6B: Leave Request Queue, Approvals, Rejections & Notifications
import React, { useState, useEffect, useCallback } from "react";
import { adminApi, extractApiError } from "../../services/adminApi";
import { useToast } from "../../context/ToastContext";
import { DataTable, StatusBadge, SelectInput, ConfirmDialog } from "../../components/admin/ui";
import { FiCheck, FiX, FiRefreshCw } from "react-icons/fi";

export default function LeaveManagement() {
  const { showToast } = useToast();
  const [leaves, setLeaves] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dialog, setDialog] = useState({ open: false });

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await adminApi.getLeaves({ status: statusFilter });
      setLeaves(res.data || []);
    } catch (err) {
      setError(extractApiError(err, "Unable to fetch leave requests."));
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    load();
  }, [load]);

  const handleDecision = async (id, status, review_notes = "") => {
    try {
      await adminApi.decideLeave(id, { status, review_notes });
      showToast(`Leave #${id} ${status}`, status === "approved" ? "success" : "warning");
      setDialog({ open: false });
      load();
    } catch (err) {
      showToast(extractApiError(err, "Failed to update leave request."), "error");
    }
  };

  const columns = [
    { key: "id", header: "ID", accessor: "id", render: (l) => <strong>#{l.id}</strong> },
    { key: "employee_name", header: "Employee", sortable: true, accessor: "employee_name" },
    { key: "dates", header: "Leave Period", render: (l) => `${String(l.start_date).slice(0, 10)} → ${String(l.end_date).slice(0, 10)}` },
    { key: "reason", header: "Reason", accessor: "reason" },
    { key: "status", header: "Status", accessor: "status", render: (l) => <StatusBadge status={l.status} /> },
    {
      key: "actions",
      header: "Decision",
      render: (l) =>
        l.status === "pending" ? (
          <div style={{ display: "flex", gap: "6px" }}>
            <button type="button" className="adm-btn adm-btn-primary" style={{ padding: "5px 10px", fontSize: "12px" }} onClick={() => handleDecision(l.id, "approved")}>
              <FiCheck /> Approve
            </button>
            <button
              type="button"
              className="adm-btn adm-btn-danger"
              style={{ padding: "5px 10px", fontSize: "12px" }}
              onClick={() =>
                setDialog({
                  open: true,
                  title: `Reject Leave #${l.id}?`,
                  description: `Applicant ${l.employee_name} will be notified with your reason.`,
                  confirmLabel: "Reject Leave",
                  variant: "danger",
                  requireReason: true,
                  reasonLabel: "Rejection Note",
                  onConfirm: (note) => handleDecision(l.id, "rejected", note),
                })
              }
            >
              <FiX /> Reject
            </button>
          </div>
        ) : (
          <span style={{ fontSize: "12px", color: "var(--adm-text-muted)" }}>{l.review_notes || "Reviewed"}</span>
        ),
    },
  ];

  return (
    <div>
      <div className="adm-page-header">
        <div>
          <h1 className="adm-page-title">Leave Management</h1>
          <p className="adm-page-subtitle">Review employee leave applications, record decisions, and notify applicants.</p>
        </div>
        <button type="button" className="adm-btn adm-btn-secondary" onClick={load}><FiRefreshCw /> Refresh</button>
      </div>

      <DataTable
        columns={columns}
        data={leaves}
        loading={loading}
        error={error}
        onRetry={load}
        searchPlaceholder="Search employee or reason..."
        filterSlot={
          <SelectInput
            style={{ width: "150px" }}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            options={[
              { value: "all", label: "All Statuses" },
              { value: "pending", label: "Pending" },
              { value: "approved", label: "Approved" },
              { value: "rejected", label: "Rejected" },
            ]}
          />
        }
      />

      <ConfirmDialog {...dialog} onCancel={() => setDialog({ open: false })} />
    </div>
  );
}
