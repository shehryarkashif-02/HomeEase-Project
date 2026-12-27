// frontend/src/pages/admin/ComplaintsSupport.jsx
// Phase 9B: Complaints & Support Ticket Resolution
import React, { useState, useEffect, useCallback } from "react";
import { adminApi, extractApiError } from "../../services/adminApi";
import { useToast } from "../../context/ToastContext";
import { DataTable, StatusBadge, SelectInput, FormField, TextAreaInput } from "../../components/admin/ui";
import { FiEdit2, FiRefreshCw, FiX } from "react-icons/fi";

export default function ComplaintsSupport() {
  const { showToast } = useToast();
  const [tickets, setTickets] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTicket, setActiveTicket] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await adminApi.getComplaints({ status: statusFilter });
      setTickets(res.data || []);
    } catch (err) {
      setError(extractApiError(err, "Unable to fetch complaints."));
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    load();
  }, [load]);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      await adminApi.updateComplaint(activeTicket.id, {
        status: activeTicket.status,
        internal_notes: activeTicket.internal_notes,
        resolution_summary: activeTicket.resolution_summary,
      });
      showToast(`Ticket #${activeTicket.id} updated`, "success");
      setActiveTicket(null);
      load();
    } catch (err) {
      showToast(extractApiError(err, "Failed to update complaint."), "error");
    }
  };

  const columns = [
    { key: "id", header: "Ticket", accessor: "id", render: (c) => <strong>#{c.id}</strong> },
    { key: "reporter_name", header: "Reporter", accessor: "reporter_name" },
    { key: "category", header: "Category", accessor: "category", render: (c) => <StatusBadge status={c.category} variant="info" /> },
    { key: "subject", header: "Subject", accessor: "subject" },
    { key: "priority", header: "Priority", accessor: "priority", render: (c) => <StatusBadge status={c.priority} /> },
    { key: "status", header: "Status", accessor: "status", render: (c) => <StatusBadge status={c.status} /> },
    {
      key: "actions",
      header: "Manage",
      render: (c) => (
        <button type="button" className="adm-btn adm-btn-secondary" style={{ padding: "5px 10px", fontSize: "12px" }} onClick={() => setActiveTicket({ ...c })}>
          <FiEdit2 /> Handle
        </button>
      ),
    },
  ];

  return (
    <div>
      <div className="adm-page-header">
        <div>
          <h1 className="adm-page-title">Complaints &amp; Support</h1>
          <p className="adm-page-subtitle">Track disputes, add internal investigation notes, and resolve customer or staff issues.</p>
        </div>
        <button type="button" className="adm-btn adm-btn-secondary" onClick={load}><FiRefreshCw /> Refresh</button>
      </div>

      <DataTable
        columns={columns}
        data={tickets}
        loading={loading}
        error={error}
        onRetry={load}
        searchPlaceholder="Search ticket subject or reporter..."
        filterSlot={
          <SelectInput
            style={{ width: "150px" }}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            options={[
              { value: "all", label: "All Statuses" },
              { value: "open", label: "Open" },
              { value: "in_progress", label: "In Progress" },
              { value: "resolved", label: "Resolved" },
              { value: "closed", label: "Closed" },
            ]}
          />
        }
      />

      {activeTicket && (
        <div className="modal-overlay" onClick={() => setActiveTicket(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
              <h3 style={{ margin: 0 }}>Ticket #{activeTicket.id}</h3>
              <button type="button" className="adm-icon-btn" onClick={() => setActiveTicket(null)}><FiX /></button>
            </div>
            <p style={{ fontSize: "13px", color: "var(--adm-text-secondary)", marginBottom: "14px" }}>
              <strong>{activeTicket.subject}</strong> — {activeTicket.description}
            </p>
            <form onSubmit={handleSave} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <FormField label="Status">
                <SelectInput value={activeTicket.status} onChange={(e) => setActiveTicket({ ...activeTicket, status: e.target.value })} options={["open", "in_progress", "resolved", "closed"]} />
              </FormField>
              <FormField label="Internal Admin Notes">
                <TextAreaInput value={activeTicket.internal_notes || ""} onChange={(e) => setActiveTicket({ ...activeTicket, internal_notes: e.target.value })} />
              </FormField>
              <FormField label="Resolution Summary">
                <TextAreaInput value={activeTicket.resolution_summary || ""} onChange={(e) => setActiveTicket({ ...activeTicket, resolution_summary: e.target.value })} />
              </FormField>
              <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px" }}>
                <button type="button" className="adm-btn adm-btn-secondary" onClick={() => setActiveTicket(null)}>Cancel</button>
                <button type="submit" className="adm-btn adm-btn-primary">Save Resolution</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
