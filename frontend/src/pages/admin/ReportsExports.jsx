// frontend/src/pages/admin/ReportsExports.jsx
// Phase 10A: Central Reporting Hub (10 Report Types + Date Filters + CSV/Print PDF Export)
import React, { useState } from "react";
import { adminApi, extractApiError, downloadCSV } from "../../services/adminApi";
import { useToast } from "../../context/ToastContext";
import { DataTable, ErrorState } from "../../components/admin/ui";
import { FiDownload, FiPrinter, FiPlay } from "react-icons/fi";

const REPORT_TYPES = [
  { key: "users", label: "User Report" },
  { key: "employees", label: "Employee Report" },
  { key: "employers", label: "Employer Report" },
  { key: "bookings", label: "Booking Report" },
  { key: "revenue", label: "Revenue Report" },
  { key: "payroll", label: "Payroll Report" },
  { key: "attendance", label: "Attendance Report" },
  { key: "verifications", label: "Verification Report" },
  { key: "services", label: "Service Performance" },
  { key: "cities", label: "City-Wise Report" },
];

export default function ReportsExports() {
  const { showToast } = useToast();
  const [selectedType, setSelectedType] = useState("users");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [generatedAt, setGeneratedAt] = useState(null);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await adminApi.getReport(selectedType, {
        dateFrom: dateFrom || undefined,
        dateTo: dateTo || undefined,
      });
      setRows(res.data || []);
      setGeneratedAt(res.generatedAt);
      showToast(`Generated ${selectedType} report (${res.count} rows)`, "success");
    } catch (err) {
      setError(extractApiError(err, "Unable to generate report."));
    } finally {
      setLoading(false);
    }
  };

  const columns = rows.length
    ? Object.keys(rows[0]).map((k) => ({
        key: k,
        header: k.replace(/_/g, " "),
        sortable: true,
        accessor: k,
      }))
    : [];

  return (
    <div>
      <div className="adm-page-header">
        <div>
          <h1 className="adm-page-title">Reports &amp; Exports</h1>
          <p className="adm-page-subtitle">Generate date-filtered operational, financial, and compliance reports in CSV or print-ready PDF.</p>
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          <button type="button" className="adm-btn adm-btn-secondary" disabled={!rows.length} onClick={() => window.print()}>
            <FiPrinter /> Print / PDF
          </button>
          <button type="button" className="adm-btn adm-btn-primary" disabled={!rows.length} onClick={() => downloadCSV(rows, `homeease-${selectedType}-report.csv`)}>
            <FiDownload /> Export CSV / Excel
          </button>
        </div>
      </div>

      {/* Report Selector */}
      <div className="adm-card" style={{ padding: "20px", marginBottom: "20px" }}>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "16px" }}>
          {REPORT_TYPES.map((rt) => (
            <button
              key={rt.key}
              type="button"
              className={`adm-btn ${selectedType === rt.key ? "adm-btn-primary" : "adm-btn-secondary"}`}
              style={{ fontSize: "12.5px", padding: "7px 12px" }}
              onClick={() => setSelectedType(rt.key)}
            >
              {rt.label}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
          <input type="date" className="adm-input" style={{ width: "160px" }} value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
          <span style={{ fontSize: "12.5px", color: "var(--adm-text-muted)" }}>to</span>
          <input type="date" className="adm-input" style={{ width: "160px" }} value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
          <button type="button" className="adm-btn adm-btn-primary" onClick={handleGenerate} disabled={loading}>
            <FiPlay /> {loading ? "Generating..." : "Run Report"}
          </button>
          {generatedAt && (
            <span style={{ fontSize: "12px", color: "var(--adm-text-muted)", marginLeft: "auto" }}>
              Last generated: {new Date(generatedAt).toLocaleString()}
            </span>
          )}
        </div>
      </div>

      {error ? (
        <div className="adm-card"><ErrorState message={error} onRetry={handleGenerate} /></div>
      ) : (
        <DataTable
          columns={columns}
          data={rows}
          loading={loading}
          emptyTitle="No report loaded"
          emptyDescription="Select a report type and click Run Report to query live database records."
        />
      )}
    </div>
  );
}
