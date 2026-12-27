// frontend/src/pages/admin/EmployersManagement.jsx
// Phase 4C: Employer Directory, Active Staff Count, Booking History & Account Status
import React, { useState, useEffect, useCallback } from "react";
import { adminApi, extractApiError } from "../../services/adminApi";
import { DataTable, StatusBadge, SelectInput } from "../../components/admin/ui";
import { FiRefreshCw } from "react-icons/fi";

export default function EmployersManagement() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("all");

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await adminApi.getEmployers({ search: search || undefined, city, limit: 100 });
      setRows(res.data || []);
    } catch (err) {
      setError(extractApiError(err, "Unable to fetch employer directory."));
    } finally {
      setLoading(false);
    }
  }, [search, city]);

  useEffect(() => {
    load();
  }, [load]);

  const columns = [
    {
      key: "name",
      header: "Employer",
      sortable: true,
      accessor: "name",
      render: (e) => (
        <div>
          <strong style={{ display: "block" }}>{e.name}</strong>
          <span style={{ fontSize: "12px", color: "var(--adm-text-muted)" }}>{e.email} • {e.phone || "—"}</span>
        </div>
      ),
    },
    { key: "city", header: "City", sortable: true, accessor: "city" },
    { key: "active_employees", header: "Active Staff", sortable: true, accessor: "active_employees", render: (e) => Number(e.active_employees || 0) },
    { key: "total_bookings", header: "Total Bookings", sortable: true, accessor: "total_bookings", render: (e) => Number(e.total_bookings || 0) },
    { key: "status", header: "Account Status", accessor: "status", render: (e) => <StatusBadge status={e.status} /> },
    { key: "created_at", header: "Joined", sortable: true, accessor: "created_at", render: (e) => (e.created_at ? new Date(e.created_at).toLocaleDateString() : "—") },
  ];

  return (
    <div>
      <div className="adm-page-header">
        <div>
          <h1 className="adm-page-title">Employer Management</h1>
          <p className="adm-page-subtitle">Household client accounts, active hired staff, and booking volume.</p>
        </div>
        <button type="button" className="adm-btn adm-btn-secondary" onClick={load}>
          <FiRefreshCw /> Refresh
        </button>
      </div>

      <DataTable
        columns={columns}
        data={rows}
        loading={loading}
        error={error}
        onRetry={load}
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search employers by name, email, or phone..."
        filterSlot={
          <SelectInput
            style={{ width: "150px" }}
            value={city}
            onChange={(e) => setCity(e.target.value)}
            options={[
              { value: "all", label: "All Cities" },
              { value: "Islamabad", label: "Islamabad" },
              { value: "Rawalpindi", label: "Rawalpindi" },
            ]}
          />
        }
      />
    </div>
  );
}
