// frontend/src/pages/employee/PaymentHistory.jsx
import React, { useState, useEffect, useCallback } from "react";
import { portalApi } from "../../services/portalApi";
import { extractApiError } from "../../services/adminApi";
import { DataTable, StatusBadge } from "../../components/admin/ui";
import { FiRefreshCw } from "react-icons/fi";
import "../../styles/admin.css";

export default function PaymentHistory() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await portalApi.getEmployeePayments();
      setPayments(res.data || []);
    } catch (err) {
      setError(extractApiError(err, "Unable to fetch earnings history."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const columns = [
    { key: "id", header: "Payout ID", accessor: "id", render: (p) => <strong>#{p.id}</strong> },
    { key: "employer_name", header: "Employer", accessor: "employer_name", render: (p) => p.employer_name || "—" },
    { key: "payment_type", header: "Type", accessor: "payment_type", render: (p) => <StatusBadge status={p.payment_type} /> },
    { key: "amount", header: "Gross Amount", sortable: true, accessor: "amount", render: (p) => <strong>Rs. {Number(p.amount || 0).toLocaleString()}</strong> },
    { key: "method", header: "Method", accessor: "method" },
    { key: "status", header: "Status", accessor: "status", render: (p) => <StatusBadge status={p.status} /> },
    { key: "created_at", header: "Date", sortable: true, accessor: "created_at", render: (p) => (p.created_at ? new Date(p.created_at).toLocaleDateString() : "—") },
  ];

  return (
    <div className="dashboard-content">
      <div className="adm-page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1 className="adm-page-title">Earnings &amp; Payout History</h1>
          <p className="adm-page-subtitle">Track monthly salary settlements and pending payouts.</p>
        </div>
        <button type="button" className="adm-btn adm-btn-secondary" onClick={load}><FiRefreshCw /> Refresh</button>
      </div>

      <DataTable
        columns={columns}
        data={payments}
        loading={loading}
        error={error}
        onRetry={load}
        searchPlaceholder="Search payouts..."
        emptyTitle="No payouts yet"
        emptyDescription="Your salary settlements and pending invoices will appear here."
      />
    </div>
  );
}
