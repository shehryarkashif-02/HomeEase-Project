// frontend/src/pages/employee/MarkAttendance.jsx
// Live PostgreSQL Daily Attendance Check-In & History
import React, { useState, useEffect, useCallback } from "react";
import { portalApi } from "../../services/portalApi";
import { extractApiError } from "../../services/adminApi";
import { useToast } from "../../context/ToastContext";
import { DataTable, StatusBadge, FormField, TextInput } from "../../components/admin/ui";
import { FiClock, FiCheckCircle, FiRefreshCw } from "react-icons/fi";
import "../../styles/admin.css";

export default function MarkAttendance() {
  const { showToast } = useToast();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [marking, setMarking] = useState(false);
  const [notes, setNotes] = useState("");
  const [clock, setClock] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const t = setInterval(() => setClock(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(t);
  }, []);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await portalApi.getEmployeeAttendance();
      setRecords(res.data || []);
    } catch (err) {
      setError(extractApiError(err, "Unable to fetch attendance history."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleMarkPresent = async () => {
    setMarking(true);
    try {
      const res = await portalApi.markAttendance({ status: "present", notes: notes || undefined });
      showToast(res.message || "Attendance marked for today!", "success");
      setNotes("");
      load();
    } catch (err) {
      showToast(extractApiError(err, "Could not mark attendance."), "error");
    } finally {
      setMarking(false);
    }
  };

  const columns = [
    { key: "created_at", header: "Date", sortable: true, accessor: "created_at", render: (r) => (r.created_at ? new Date(r.created_at).toLocaleDateString() : "—") },
    { key: "check_in", header: "Check In", accessor: "check_in", render: (r) => r.check_in || "—" },
    { key: "check_out", header: "Check Out", accessor: "check_out", render: (r) => r.check_out || "—" },
    { key: "status", header: "Status", accessor: "status", render: (r) => <StatusBadge status={r.status} /> },
    { key: "notes", header: "Notes", accessor: "notes", render: (r) => r.notes || "—" },
  ];

  return (
    <div className="dashboard-content">
      <div className="adm-page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1 className="adm-page-title">Daily Attendance &amp; Shift Logs</h1>
          <p className="adm-page-subtitle">Record your daily check-in directly into PostgreSQL and review past shifts.</p>
        </div>
        <button type="button" className="adm-btn adm-btn-secondary" onClick={load}><FiRefreshCw /> Refresh</button>
      </div>

      {/* Live Check-In Card */}
      <div className="adm-card" style={{ padding: "24px", display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "16px", flexWrap: "wrap" }}>
        <div>
          <span style={{ fontSize: "12px", color: "#64748b", fontWeight: 600 }}>CURRENT TIME</span>
          <div style={{ fontSize: "26px", fontWeight: 800, color: "#0f172a", display: "flex", alignItems: "center", gap: "8px" }}>
            <FiClock style={{ color: "#00796b" }} /> {clock}
          </div>
        </div>

        <div style={{ flex: 1, minWidth: "220px", maxWidth: "420px" }}>
          <FormField label="Optional Shift Note">
            <TextInput placeholder="e.g. Morning kitchen & cleaning shift" value={notes} onChange={(e) => setNotes(e.target.value)} />
          </FormField>
        </div>

        <button type="button" className="adm-btn adm-btn-primary" style={{ padding: "10px 20px" }} disabled={marking} onClick={handleMarkPresent}>
          <FiCheckCircle /> {marking ? "Submitting..." : "Mark Present Today"}
        </button>
      </div>

      <DataTable
        columns={columns}
        data={records}
        loading={loading}
        error={error}
        onRetry={load}
        searchPlaceholder="Search attendance logs..."
        emptyTitle="No attendance records yet"
        emptyDescription="Click 'Mark Present Today' above to record your first shift."
      />
    </div>
  );
}
