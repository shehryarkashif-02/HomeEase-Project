// frontend/src/pages/employer/MyBookings.jsx
import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { portalApi } from "../../services/portalApi";
import { extractApiError } from "../../services/adminApi";
import { DataTable, StatusBadge } from "../../components/admin/ui";
import { FiPlusCircle, FiRefreshCw } from "react-icons/fi";
import "../../styles/admin.css";

export default function MyBookings() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await portalApi.getEmployerBookings();
      setBookings(res.data || []);
    } catch (err) {
      setError(extractApiError(err, "Unable to fetch your bookings."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const columns = [
    { key: "id", header: "Booking", sortable: true, accessor: "id", render: (b) => <strong>#{b.id}</strong> },
    { key: "employee_name", header: "Staff Member", sortable: true, accessor: "employee_name" },
    { key: "employee_phone", header: "Phone", accessor: "employee_phone", render: (b) => b.employee_phone || "—" },
    { key: "service_name", header: "Service", sortable: true, accessor: "service_name" },
    { key: "city", header: "City", accessor: "city" },
    { key: "status", header: "Status", accessor: "status", render: (b) => <StatusBadge status={b.status} /> },
    { key: "created_at", header: "Booked On", sortable: true, accessor: "created_at", render: (b) => (b.created_at ? new Date(b.created_at).toLocaleDateString() : "—") },
  ];

  return (
    <div className="dashboard-content">
      <div className="adm-page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1 className="adm-page-title">My Bookings &amp; Hires</h1>
          <p className="adm-page-subtitle">All active, pending, and completed domestic staff hires.</p>
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          <button type="button" className="adm-btn adm-btn-secondary" onClick={load}><FiRefreshCw /> Refresh</button>
          <button type="button" className="adm-btn adm-btn-primary" onClick={() => navigate("/employer/hire")}><FiPlusCircle /> New Hire</button>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={bookings}
        loading={loading}
        error={error}
        onRetry={load}
        searchPlaceholder="Search bookings..."
        emptyTitle="No bookings yet"
        emptyDescription="Click New Hire to book your first verified domestic helper."
      />
    </div>
  );
}
