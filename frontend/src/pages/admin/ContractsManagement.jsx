// frontend/src/pages/admin/ContractsManagement.jsx
// Phase 5C: Contracts Lifecycle, Expirations, Renewals & Downloads
import React, { useState, useEffect, useCallback } from "react";
import { adminApi, extractApiError } from "../../services/adminApi";
import { useToast } from "../../context/ToastContext";
import { DataTable, StatusBadge, SelectInput } from "../../components/admin/ui";
import { FiDownload, FiRefreshCw, FiCalendar } from "react-icons/fi";

export default function ContractsManagement() {
  const { showToast } = useToast();
  const [contracts, setContracts] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await adminApi.getContracts({ status: statusFilter });
      setContracts(res.data || []);
    } catch (err) {
      setError(extractApiError(err, "Unable to fetch contracts."));
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    load();
  }, [load]);

  const handleRenew = async (c) => {
    try {
      const currentEnd = c.end_date ? new Date(c.end_date) : new Date();
      currentEnd.setDate(currentEnd.getDate() + 30);
      const nextDate = currentEnd.toISOString().slice(0, 10);
      await adminApi.updateContract(c.id, { status: "active", end_date: nextDate });
      showToast(`Contract #${c.id} extended to ${nextDate}`, "success");
      load();
    } catch (err) {
      showToast(extractApiError(err, "Failed to extend contract."), "error");
    }
  };

  const handleDownload = async (id) => {
    try {
      const blob = await adminApi.downloadContract(id);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `Contract_${id}.txt`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      showToast(extractApiError(err, "Failed to download contract."), "error");
    }
  };

  const columns = [
    { key: "id", header: "ID", sortable: true, accessor: "id", render: (c) => <strong>#{c.id}</strong> },
    { key: "service", header: "Service", sortable: true, accessor: "service" },
    { key: "employer_name", header: "Employer", accessor: "employer_name" },
    { key: "employee_name", header: "Employee", accessor: "employee_name" },
    { key: "salary", header: "Salary", sortable: true, accessor: "salary", render: (c) => `Rs. ${Number(c.salary || 0).toLocaleString()}` },
    { key: "start_date", header: "Start Date", sortable: true, accessor: "start_date", render: (c) => (c.start_date ? String(c.start_date).slice(0, 10) : "—") },
    { key: "end_date", header: "End Date", sortable: true, accessor: "end_date", render: (c) => (c.end_date ? String(c.end_date).slice(0, 10) : "—") },
    { key: "status", header: "Status", accessor: "status", render: (c) => <StatusBadge status={c.status} /> },
    {
      key: "actions",
      header: "Actions",
      render: (c) => (
        <div style={{ display: "flex", gap: "6px" }}>
          <button type="button" className="adm-btn adm-btn-secondary" style={{ padding: "5px 9px", fontSize: "12px" }} onClick={() => handleRenew(c)}>
            <FiCalendar /> +30d
          </button>
          <button type="button" className="adm-btn adm-btn-secondary" style={{ padding: "5px 8px" }} title="Download Contract" onClick={() => handleDownload(c.id)}>
            <FiDownload />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="adm-page-header">
        <div>
          <h1 className="adm-page-title">Contracts Management</h1>
          <p className="adm-page-subtitle">Track active, expiring, expired, completed, and cancelled contracts with renewal controls.</p>
        </div>
        <button type="button" className="adm-btn adm-btn-secondary" onClick={load}><FiRefreshCw /> Refresh</button>
      </div>

      <DataTable
        columns={columns}
        data={contracts}
        loading={loading}
        error={error}
        onRetry={load}
        searchPlaceholder="Search contracts..."
        filterSlot={
          <SelectInput
            style={{ width: "160px" }}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            options={[
              { value: "all", label: "All Statuses" },
              { value: "active", label: "Active" },
              { value: "pending", label: "Pending" },
              { value: "completed", label: "Completed" },
              { value: "expired", label: "Expired" },
              { value: "cancelled", label: "Cancelled" },
            ]}
          />
        }
      />
    </div>
  );
}
