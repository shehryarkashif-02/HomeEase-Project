// frontend/src/pages/admin/AuditLogs.jsx
// Phase 10C: Immutable Administrative Audit Log Viewer
import React, { useState, useEffect, useCallback } from "react";
import { adminApi, extractApiError, downloadCSV } from "../../services/adminApi";
import { DataTable, StatusBadge, SelectInput } from "../../components/admin/ui";
import { FiDownload, FiRefreshCw } from "react-icons/fi";

export default function AuditLogs() {
  const [logs, setLogs] = useState([]);
  const [entityFilter, setEntityFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await adminApi.getAuditLogs({ entityType: entityFilter });
      setLogs(res.data || []);
    } catch (err) {
      setError(extractApiError(err, "Unable to fetch audit logs."));
    } finally {
      setLoading(false);
    }
  }, [entityFilter]);

  useEffect(() => {
    load();
  }, [load]);

  const formatJson = (v) => {
    if (!v) return "—";
    try {
      return typeof v === "string" ? v : JSON.stringify(v);
    } catch {
      return String(v);
    }
  };

  const columns = [
    { key: "created_at", header: "Timestamp", sortable: true, accessor: "created_at", render: (l) => (l.created_at ? new Date(l.created_at).toLocaleString() : "—") },
    { key: "admin_email", header: "Administrator", accessor: "admin_email", render: (l) => l.admin_email || `Admin #${l.admin_id}` },
    { key: "action", header: "Action", accessor: "action", render: (l) => <StatusBadge status={l.action} variant="accent" /> },
    { key: "entity", header: "Target", render: (l) => `${l.entity_type}${l.entity_id ? ` #${l.entity_id}` : ""}` },
    { key: "previous_value", header: "Previous", render: (l) => <code style={{ fontSize: "11px" }}>{formatJson(l.previous_value).slice(0, 70)}</code> },
    { key: "updated_value", header: "Updated", render: (l) => <code style={{ fontSize: "11px" }}>{formatJson(l.updated_value).slice(0, 70)}</code> },
    { key: "ip_address", header: "IP", accessor: "ip_address", render: (l) => l.ip_address || "—" },
  ];

  return (
    <div>
      <div className="adm-page-header">
        <div>
          <h1 className="adm-page-title">Audit Logs</h1>
          <p className="adm-page-subtitle">Protected, append-only history of administrative actions across the platform.</p>
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          <button type="button" className="adm-btn adm-btn-secondary" onClick={load}><FiRefreshCw /> Refresh</button>
          <button type="button" className="adm-btn adm-btn-primary" disabled={!logs.length} onClick={() => downloadCSV(logs, "homeease-audit-logs.csv")}>
            <FiDownload /> Export CSV
          </button>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={logs}
        loading={loading}
        error={error}
        onRetry={load}
        searchPlaceholder="Search action, admin email, or entity..."
        filterSlot={
          <SelectInput
            style={{ width: "165px" }}
            value={entityFilter}
            onChange={(e) => setEntityFilter(e.target.value)}
            options={[
              { value: "all", label: "All Entities" },
              { value: "user", label: "Users" },
              { value: "service", label: "Services" },
              { value: "booking", label: "Bookings" },
              { value: "contract", label: "Contracts" },
              { value: "payment", label: "Payments" },
              { value: "user_document", label: "Verifications" },
              { value: "complaint", label: "Complaints" },
              { value: "platform_settings", label: "Settings" },
            ]}
          />
        }
      />
    </div>
  );
}
