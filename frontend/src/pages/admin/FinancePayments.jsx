// frontend/src/pages/admin/FinancePayments.jsx
// Phase 7: Finance, Payments & Monthly Payroll Ledger with Transactional Settlement
import React, { useState, useEffect, useCallback } from "react";
import { adminApi, extractApiError, downloadCSV } from "../../services/adminApi";
import { useToast } from "../../context/ToastContext";
import { DataTable, StatusBadge, SelectInput, ConfirmDialog } from "../../components/admin/ui";
import { StatusBreakdownBar } from "../../components/admin/AdminCharts";
import { FiDownload, FiCheck, FiRefreshCw, FiFileText, FiX } from "react-icons/fi";

export default function FinancePayments() {
  const { showToast } = useToast();
  const [payments, setPayments] = useState([]);
  const [summary, setSummary] = useState(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [settleTarget, setSettleTarget] = useState(null);
  const [receipt, setReceipt] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await adminApi.getPayments({ status: statusFilter, type: typeFilter });
      setPayments(res.data || []);
      setSummary(res.summary || null);
    } catch (err) {
      setError(extractApiError(err, "Unable to fetch financial transactions."));
    } finally {
      setLoading(false);
    }
  }, [statusFilter, typeFilter]);

  useEffect(() => {
    load();
  }, [load]);

  const handleSettle = async (referenceNo) => {
    try {
      await adminApi.settlePayment(settleTarget.id, { reference_no: referenceNo });
      showToast(`Payment #${settleTarget.id} settled (Ref: ${referenceNo})`, "success");
      setSettleTarget(null);
      load();
    } catch (err) {
      showToast(extractApiError(err, "Settlement failed."), "error");
    }
  };

  const columns = [
    { key: "id", header: "Txn ID", sortable: true, accessor: "id", render: (p) => <strong>#{p.id}</strong> },
    { key: "employer_name", header: "Employer (Payer)", accessor: "employer_name", render: (p) => p.employer_name || "—" },
    { key: "employee_name", header: "Employee (Payee)", accessor: "employee_name", render: (p) => p.employee_name || "—" },
    { key: "payment_type", header: "Type", accessor: "payment_type", render: (p) => <StatusBadge status={p.payment_type} /> },
    { key: "amount", header: "Amount", sortable: true, accessor: "amount", render: (p) => <strong>Rs. {Number(p.amount || 0).toLocaleString()}</strong> },
    { key: "admin_fee_total", header: "Platform Fee", accessor: "admin_fee_total", render: (p) => `Rs. ${Number(p.admin_fee_total || 0).toLocaleString()}` },
    { key: "method", header: "Method", accessor: "method" },
    { key: "status", header: "Status", accessor: "status", render: (p) => <StatusBadge status={p.status} /> },
    {
      key: "actions",
      header: "Actions",
      render: (p) => (
        <div style={{ display: "flex", gap: "6px" }}>
          {p.status !== "completed" && (
            <button
              type="button"
              className="adm-btn adm-btn-primary"
              style={{ padding: "5px 9px", fontSize: "12px" }}
              onClick={() => setSettleTarget(p)}
            >
              <FiCheck /> Settle
            </button>
          )}
          <button
            type="button"
            className="adm-btn adm-btn-secondary"
            style={{ padding: "5px 8px" }}
            title="View Receipt"
            onClick={() => setReceipt(p)}
          >
            <FiFileText />
          </button>
        </div>
      ),
    },
  ];

  const s = summary || {};

  return (
    <div>
      <div className="adm-page-header">
        <div>
          <h1 className="adm-page-title">Finance, Payments &amp; Payroll</h1>
          <p className="adm-page-subtitle">Transactions, monthly payroll, platform fee accounting, and verified settlements.</p>
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          <button type="button" className="adm-btn adm-btn-secondary" onClick={load}><FiRefreshCw /> Refresh</button>
          <button type="button" className="adm-btn adm-btn-primary" disabled={!payments.length} onClick={() => downloadCSV(payments, "homeease-finance-ledger.csv")}>
            <FiDownload /> Export CSV
          </button>
        </div>
      </div>

      {summary && (
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "20px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "14px" }}>
            {[
              { label: "Completed Volume", val: `Rs. ${Number(s.completed_total || 0).toLocaleString()}` },
              { label: "Platform Earnings (5%)", val: `Rs. ${Number(s.platform_fees || 0).toLocaleString()}` },
              { label: "Pending Settlements", val: `Rs. ${Number(s.pending_total || 0).toLocaleString()}` },
              { label: "Overdue Balance", val: `Rs. ${Number(s.overdue_total || 0).toLocaleString()}` },
            ].map((item) => (
              <div key={item.label} className="adm-card" style={{ padding: "16px" }}>
                <span style={{ fontSize: "12px", color: "var(--adm-text-muted)", fontWeight: 600 }}>{item.label}</span>
                <strong style={{ display: "block", fontSize: "20px", marginTop: "6px" }}>{item.val}</strong>
              </div>
            ))}
          </div>

          <div className="adm-card" style={{ padding: "18px 20px" }}>
            <StatusBreakdownBar
              segments={[
                { label: "Completed", value: Number(s.completed_total || 0), displayValue: `Rs. ${Number(s.completed_total || 0).toLocaleString()}`, color: "#10b981" },
                { label: "Pending", value: Number(s.pending_total || 0), displayValue: `Rs. ${Number(s.pending_total || 0).toLocaleString()}`, color: "#f59e0b" },
                { label: "Overdue", value: Number(s.overdue_total || 0), displayValue: `Rs. ${Number(s.overdue_total || 0).toLocaleString()}`, color: "#ef4444" },
              ]}
            />
          </div>
        </div>
      )}

      <DataTable
        columns={columns}
        data={payments}
        loading={loading}
        error={error}
        onRetry={load}
        searchPlaceholder="Search employer, employee, or method..."
        filterSlot={
          <>
            <SelectInput
              style={{ width: "145px" }}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              options={[
                { value: "all", label: "All Statuses" },
                { value: "completed", label: "Completed" },
                { value: "pending", label: "Pending" },
                { value: "overdue", label: "Overdue" },
                { value: "failed", label: "Failed" },
              ]}
            />
            <SelectInput
              style={{ width: "145px" }}
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              options={[
                { value: "all", label: "All Types" },
                { value: "monthly", label: "Monthly Payroll" },
                { value: "booking", label: "Booking" },
              ]}
            />
          </>
        }
      />

      <ConfirmDialog
        open={Boolean(settleTarget)}
        title={`Confirm Settlement for Payment #${settleTarget?.id || ""}`}
        description={`Only confirm after verifying receipt of Rs. ${Number(settleTarget?.amount || 0).toLocaleString()}. A bank or gateway transaction reference is required.`}
        confirmLabel="Confirm Settlement"
        requireReason
        reasonLabel="Verified Transaction Reference No."
        onConfirm={handleSettle}
        onCancel={() => setSettleTarget(null)}
      />

      {receipt && (
        <div className="modal-overlay" onClick={() => setReceipt(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
              <h3 style={{ margin: 0 }}>Payment Receipt #{receipt.id}</h3>
              <button type="button" className="adm-icon-btn" onClick={() => setReceipt(null)}><FiX /></button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "13.5px" }}>
              <div><strong>Employer:</strong> {receipt.employer_name || "—"}</div>
              <div><strong>Employee:</strong> {receipt.employee_name || "—"}</div>
              <div><strong>Amount:</strong> Rs. {Number(receipt.amount || 0).toLocaleString()}</div>
              <div><strong>Platform Fee:</strong> Rs. {Number(receipt.admin_fee_total || 0).toLocaleString()}</div>
              <div><strong>Method:</strong> {receipt.method}</div>
              <div><strong>Reference:</strong> {receipt.reference_no || "Pending"}</div>
              <div><strong>Status:</strong> <StatusBadge status={receipt.status} /></div>
              <div><strong>Created:</strong> {receipt.created_at ? new Date(receipt.created_at).toLocaleString() : "—"}</div>
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px", marginTop: "18px" }}>
              <button type="button" className="adm-btn adm-btn-primary" onClick={() => window.print()}>Print Receipt</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
