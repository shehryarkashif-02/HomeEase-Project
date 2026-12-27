// frontend/src/pages/employer/Payments.jsx
import React, { useState, useEffect, useCallback } from "react";
import { portalApi } from "../../services/portalApi";
import { extractApiError } from "../../services/adminApi";
import { DataTable, StatusBadge } from "../../components/admin/ui";
import { FiRefreshCw } from "react-icons/fi";
import "../../styles/admin.css";

export default function Payments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await portalApi.getEmployerPayments();
      setPayments(res.data || []);
    } catch (err) {
      setError(extractApiError(err, "Unable to fetch payment records."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const columns = [
    { key: "id", header: "Invoice", sortable: true, accessor: "id", render: (p) => <strong>#{p.id}</strong> },
    { key: "employee_name", header: "Paid To", accessor: "employee_name", render: (p) => p.employee_name || "—" },
    { key: "payment_type", header: "Type", accessor: "payment_type", render: (p) => <StatusBadge status={p.payment_type} /> },
    { key: "amount", header: "Amount", sortable: true, accessor: "amount", render: (p) => <strong>Rs. {Number(p.amount || 0).toLocaleString()}</strong> },
    { key: "method", header: "Method", accessor: "method" },
    { key: "status", header: "Status", accessor: "status", render: (p) => <StatusBadge status={p.status} /> },
    { key: "created_at", header: "Date", sortable: true, accessor: "created_at", render: (p) => (p.created_at ? new Date(p.created_at).toLocaleDateString() : "—") },
  ];

  return (
    <div className="dashboard-content">
      <div className="adm-page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1 className="adm-page-title">Payments &amp; Payroll</h1>
          <p className="adm-page-subtitle">Track monthly salary invoices, platform fees, and completed settlements.</p>
        </div>
        <button type="button" className="adm-btn adm-btn-secondary" onClick={load}><FiRefreshCw /> Refresh</button>
      </div>

      <DataTable
        columns={columns}
        data={payments}
        loading={loading}
        error={error}
        onRetry={load}
        searchPlaceholder="Search invoices..."
        emptyTitle="No payment invoices yet"
        emptyDescription="Monthly salary invoices are generated automatically when you hire a helper."
      />
    </div>
  );
}
