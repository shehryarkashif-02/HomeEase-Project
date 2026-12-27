// frontend/src/pages/admin/AttendanceManagement.jsx
// Phase 6A: Daily Attendance Monitoring, Authorized Corrections & CSV Export
import React, { useState, useEffect, useCallback } from "react";
import { adminApi, extractApiError, downloadCSV } from "../../services/adminApi";
import { useToast } from "../../context/ToastContext";
import { DataTable, StatusBadge, SelectInput } from "../../components/admin/ui";
import { FiDownload, FiRefreshCw } from "react-icons/fi";

export default function AttendanceManagement() {
  const { showToast } = useToast();
  const [records, setRecords] = useState([]);
  const [dateFilter, setDateFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await adminApi.getAttendance({
        date: dateFilter || undefined,
        status: statusFilter,
      });
      setRecords(res.data || []);
    } catch (err) {
      setError(extractApiError(err, "Unable to fetch attendance records."));
    } finally {
      setLoading(false);
    }
  }, [dateFilter, statusFilter]);

  useEffect(() => {
    load();
  }, [load]);

  const handleCorrect = async (id, nextStatus) => {
    try {
      await adminApi.correctAttendance(id, { status: nextStatus });
      showToast(`Attendance #${id} updated to ${nextStatus}`, "success");
      load();
    } catch (err) {
      showToast(extractApiError(err, "Failed to update attendance."), "error");
    }
  };

  const columns = [
    { key: "id", header: "ID", accessor: "id", render: (r) => <strong>#{r.id}</strong> },
    { key: "employee_name", header: "Employee", sortable: true, accessor: "employee_name" },
    { key: "city", header: "City", accessor: "city" },
    { key: "created_at", header: "Timestamp", sortable: true, accessor: "created_at", render: (r) => (r.created_at ? new Date(r.created_at).toLocaleString() : "—") },
    { key: "check_in", header: "Check In", accessor: "check_in", render: (r) => r.check_in || "—" },
    { key: "check_out", header: "Check Out", accessor: "check_out", render: (r) => r.check_out || "—" },
    { key: "status", header: "Status", accessor: "status", render: (r) => <StatusBadge status={r.status} /> },
    {
      key: "correct",
      header: "Admin Correction",
      render: (r) => (
        <SelectInput
          style={{ width: "120px", padding: "5px 8px", fontSize: "12px" }}
          value={r.status}
          onChange={(e) => handleCorrect(r.id, e.target.value)}
          options={["present", "absent", "late", "leave"]}
        />
      ),
    },
  ];

  return (
    <div>
      <div className="adm-page-header">
        <div>
          <h1 className="adm-page-title">Attendance Management</h1>
          <p className="adm-page-subtitle">Daily check-in/check-out logs, authorized record corrections, and CSV exports.</p>
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          <button type="button" className="adm-btn adm-btn-secondary" onClick={load}><FiRefreshCw /> Refresh</button>
          <button type="button" className="adm-btn adm-btn-primary" disabled={!records.length} onClick={() => downloadCSV(records, "homeease-attendance.csv")}>
            <FiDownload /> Export CSV
          </button>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={records}
        loading={loading}
        error={error}
        onRetry={load}
        searchPlaceholder="Search employee or city..."
        filterSlot={
          <>
            <input type="date" className="adm-input" style={{ width: "155px" }} value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} />
            <SelectInput
              style={{ width: "140px" }}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              options={[
                { value: "all", label: "All Statuses" },
                { value: "present", label: "Present" },
                { value: "absent", label: "Absent" },
                { value: "late", label: "Late" },
                { value: "leave", label: "Leave" },
              ]}
            />
          </>
        }
      />
    </div>
  );
}
