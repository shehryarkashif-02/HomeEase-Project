// frontend/src/pages/admin/EmployeesManagement.jsx
// Phase 4B: Employee Directory, Specializations, Ratings, Bookings & Verification Status
import React, { useState, useEffect, useCallback } from "react";
import { adminApi, extractApiError } from "../../services/adminApi";
import { DataTable, StatusBadge, SelectInput } from "../../components/admin/ui";
import { FiRefreshCw, FiStar } from "react-icons/fi";

export default function EmployeesManagement() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("all");

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await adminApi.getEmployees({ search: search || undefined, city, limit: 100 });
      setRows(res.data || []);
    } catch (err) {
      setError(extractApiError(err, "Unable to fetch employee directory."));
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
      header: "Employee",
      sortable: true,
      accessor: "name",
      render: (e) => (
        <div>
          <strong style={{ display: "block" }}>{e.name}</strong>
          <span style={{ fontSize: "12px", color: "var(--adm-text-muted)" }}>{e.email} • {e.phone || "—"}</span>
        </div>
      ),
    },
    { key: "specializations", header: "Services", accessor: "specializations", render: (e) => e.specializations || "Unassigned" },
    { key: "city", header: "City", sortable: true, accessor: "city" },
    { key: "total_bookings", header: "Bookings", sortable: true, accessor: "total_bookings" },
    {
      key: "avg_rating",
      header: "Rating",
      sortable: true,
      accessor: "avg_rating",
      render: (e) => (
        <span style={{ display: "inline-flex", alignItems: "center", gap: "4px", fontWeight: 600 }}>
          <FiStar style={{ color: "#f59e0b" }} /> {Number(e.avg_rating || 0).toFixed(1)}
        </span>
      ),
    },
    { key: "cnic", header: "CNIC Status", accessor: "cnic_verified", render: (e) => <StatusBadge status={e.cnic_verified} /> },
    { key: "status", header: "Account", accessor: "status", render: (e) => <StatusBadge status={e.status} /> },
  ];

  return (
    <div>
      <div className="adm-page-header">
        <div>
          <h1 className="adm-page-title">Employee Management</h1>
          <p className="adm-page-subtitle">Domestic staff directory, service specializations, ratings, and verification status.</p>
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
        searchPlaceholder="Search employees by name, email, or phone..."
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
