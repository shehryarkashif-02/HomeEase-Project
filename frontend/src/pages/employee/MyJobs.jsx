// frontend/src/pages/employee/MyJobs.jsx
import React, { useState, useEffect, useCallback } from "react";
import { portalApi } from "../../services/portalApi";
import { extractApiError } from "../../services/adminApi";
import { DataTable, StatusBadge } from "../../components/admin/ui";
import { FiRefreshCw } from "react-icons/fi";
import "../../styles/admin.css";

export default function MyJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await portalApi.getEmployeeJobs();
      setJobs(res.data || []);
    } catch (err) {
      setError(extractApiError(err, "Unable to fetch your assigned jobs."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const columns = [
    { key: "id", header: "Booking", accessor: "id", render: (j) => <strong>#{j.id}</strong> },
    { key: "service_name", header: "Service", sortable: true, accessor: "service_name" },
    { key: "employer_name", header: "Employer", sortable: true, accessor: "employer_name" },
    { key: "employer_phone", header: "Contact", accessor: "employer_phone", render: (j) => j.employer_phone || "—" },
    { key: "city", header: "City", accessor: "city" },
    { key: "status", header: "Status", accessor: "status", render: (j) => <StatusBadge status={j.status} /> },
    { key: "created_at", header: "Assigned On", sortable: true, accessor: "created_at", render: (j) => (j.created_at ? new Date(j.created_at).toLocaleDateString() : "—") },
  ];

  return (
    <div className="dashboard-content">
      <div className="adm-page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1 className="adm-page-title">My Assigned Service Jobs</h1>
          <p className="adm-page-subtitle">Active and past household placements assigned to your profile.</p>
        </div>
        <button type="button" className="adm-btn adm-btn-secondary" onClick={load}><FiRefreshCw /> Refresh</button>
      </div>

      <DataTable
        columns={columns}
        data={jobs}
        loading={loading}
        error={error}
        onRetry={load}
        searchPlaceholder="Search jobs or employers..."
        emptyTitle="No jobs assigned yet"
        emptyDescription="When an employer books your profile, your placement details will appear here."
      />
    </div>
  );
}
