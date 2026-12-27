// frontend/src/pages/employer/AttendanceView.jsx
import React, { useState, useEffect, useCallback } from "react";
import { portalApi } from "../../services/portalApi";
import { extractApiError } from "../../services/adminApi";
import { DataTable, StatusBadge } from "../../components/admin/ui";
import { FiRefreshCw } from "react-icons/fi";
import "../../styles/admin.css";

export default function AttendanceView() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await portalApi.getEmployerAttendance();
      setRecords(res.data || []);
    } catch (err) {
      setError(extractApiError(err, "Unable to fetch staff attendance logs."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const columns = [
    { key: "employee_name", header: "Employee", sortable: true, accessor: "employee_name", render: (r) => <strong>{r.employee_name}</strong> },
    { key: "created_at", header: "Date", sortable: true, accessor: "created_at", render: (r) => (r.created_at ? new Date(r.created_at).toLocaleDateString() : "—") },
    { key: "check_in", header: "Check In", accessor: "check_in", render: (r) => r.check_in || "—" },
    { key: "check_out", header: "Check Out", accessor: "check_out", render: (r) => r.check_out || "—" },
    { key: "status", header: "Status", accessor: "status", render: (r) => <StatusBadge status={r.status} /> },
    { key: "notes", header: "Shift Note", accessor: "notes", render: (r) => r.notes || "—" },
  ];

  return (
    <div className="dashboard-content">
      <div className="adm-page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1 className="adm-page-title">Staff Attendance Logs</h1>
          <p className="adm-page-subtitle">Real-time shift check-ins recorded by your hired domestic staff.</p>
        </div>
        <button type="button" className="adm-btn adm-btn-secondary" onClick={load}><FiRefreshCw /> Refresh</button>
      </div>

      <DataTable
        columns={columns}
        data={records}
        loading={loading}
        error={error}
        onRetry={load}
        searchPlaceholder="Search employee or note..."
        emptyTitle="No attendance records yet"
        emptyDescription="Attendance logs appear here once your hired staff check in for their shifts."
      />
    </div>
  );
}
