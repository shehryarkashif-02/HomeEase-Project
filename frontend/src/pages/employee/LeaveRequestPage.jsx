// frontend/src/pages/employee/LeaveRequestPage.jsx
// Live PostgreSQL Leave Submission & History
import React, { useState, useEffect, useCallback } from "react";
import { portalApi } from "../../services/portalApi";
import { extractApiError } from "../../services/adminApi";
import { useToast } from "../../context/ToastContext";
import { DataTable, StatusBadge, FormField, TextInput, TextAreaInput } from "../../components/admin/ui";
import { FiSend, FiRefreshCw } from "react-icons/fi";
import "../../styles/admin.css";

export default function LeaveRequestPage() {
  const { showToast } = useToast();
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({ start_date: "", end_date: "", reason: "" });

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await portalApi.getEmployeeLeaves();
      setLeaves(res.data || []);
    } catch (err) {
      setError(extractApiError(err, "Unable to fetch leave history."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await portalApi.submitLeave(form);
      showToast(res.message || "Leave request submitted", "success");
      setForm({ start_date: "", end_date: "", reason: "" });
      load();
    } catch (err) {
      showToast(extractApiError(err, "Failed to submit leave request."), "error");
    } finally {
      setSubmitting(false);
    }
  };

  const columns = [
    { key: "id", header: "ID", accessor: "id", render: (l) => <strong>#{l.id}</strong> },
    { key: "dates", header: "Leave Period", render: (l) => `${String(l.start_date).slice(0, 10)} → ${String(l.end_date).slice(0, 10)}` },
    { key: "reason", header: "Reason", accessor: "reason" },
    { key: "status", header: "Status", accessor: "status", render: (l) => <StatusBadge status={l.status} /> },
    { key: "review_notes", header: "Admin Note", accessor: "review_notes", render: (l) => l.review_notes || "—" },
  ];

  return (
    <div className="dashboard-content">
      <div className="adm-page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1 className="adm-page-title">Leave Application Portal</h1>
          <p className="adm-page-subtitle">Submit time-off requests for administrator review and track approval status.</p>
        </div>
        <button type="button" className="adm-btn adm-btn-secondary" onClick={load}><FiRefreshCw /> Refresh</button>
      </div>

      <div className="adm-card" style={{ padding: "22px" }}>
        <h3 style={{ margin: "0 0 14px 0", fontSize: "15px", fontWeight: 700 }}>Submit New Leave Request</h3>
        <form onSubmit={handleSubmit} style={{ display: "grid", gap: "12px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px" }}>
            <FormField label="Start Date" required>
              <TextInput type="date" required value={form.start_date} onChange={(e) => setForm({ ...form, start_date: e.target.value })} />
            </FormField>
            <FormField label="End Date" required>
              <TextInput type="date" required value={form.end_date} onChange={(e) => setForm({ ...form, end_date: e.target.value })} />
            </FormField>
          </div>
          <FormField label="Reason" required>
            <TextAreaInput required placeholder="Explain the reason for your leave..." value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} />
          </FormField>
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <button type="submit" className="adm-btn adm-btn-primary" disabled={submitting}>
              <FiSend /> {submitting ? "Submitting..." : "Submit Leave Request"}
            </button>
          </div>
        </form>
      </div>

      <DataTable columns={columns} data={leaves} loading={loading} error={error} onRetry={load} searchPlaceholder="Search leave history..." />
    </div>
  );
}
