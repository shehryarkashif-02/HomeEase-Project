// frontend/src/pages/admin/VerificationCenter.jsx
// Phase 8: Protected CNIC & Employee Document Verification Center
import React, { useState, useEffect, useCallback } from "react";
import { adminApi, extractApiError } from "../../services/adminApi";
import { useToast } from "../../context/ToastContext";
import { DataTable, StatusBadge, SelectInput, ConfirmDialog } from "../../components/admin/ui";
import { FiEye, FiCheck, FiX, FiRefreshCw, FiShield } from "react-icons/fi";

export default function VerificationCenter({ initialScope = "cnic" }) {
  const { showToast } = useToast();
  const [scope, setScope] = useState(initialScope); // "cnic" | "documents" | "all"
  const [statusFilter, setStatusFilter] = useState("all");
  const [docs, setDocs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedDoc, setSelectedDoc] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [previewError, setPreviewError] = useState(null);
  const [rejectTarget, setRejectTarget] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await adminApi.getVerifications({ scope, status: statusFilter });
      setDocs(res.data || []);
    } catch (err) {
      setError(extractApiError(err, "Unable to fetch verification queue."));
    } finally {
      setLoading(false);
    }
  }, [scope, statusFilter]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleInspect = async (doc) => {
    setSelectedDoc(doc);
    setPreviewUrl(null);
    setPreviewError(null);
    try {
      const blob = await adminApi.getDocumentBlob(doc.id);
      setPreviewUrl(URL.createObjectURL(blob));
    } catch (err) {
      setPreviewError(extractApiError(err, "Protected document image could not be loaded."));
    }
  };

  const handleDecision = async (docId, action, reason = "") => {
    try {
      await adminApi.decideVerification(docId, { action, reason });
      showToast(`Document #${docId} ${action === "verify" ? "approved" : "rejected"}`, action === "verify" ? "success" : "warning");
      setSelectedDoc(null);
      setRejectTarget(null);
      load();
    } catch (err) {
      showToast(extractApiError(err, "Verification action failed."), "error");
    }
  };

  const columns = [
    {
      key: "applicant_name",
      header: "Applicant",
      sortable: true,
      accessor: "applicant_name",
      render: (d) => (
        <div>
          <strong style={{ display: "block" }}>{d.applicant_name}</strong>
          <span style={{ fontSize: "12px", color: "var(--adm-text-muted)" }}>{d.email} • {d.city}</span>
        </div>
      ),
    },
    { key: "doc_type", header: "Document Type", accessor: "doc_type", render: (d) => <StatusBadge status={d.doc_type} variant="accent" /> },
    { key: "doc_number", header: "Document No.", accessor: "doc_number", render: (d) => d.doc_number || "—" },
    { key: "uploaded_at", header: "Uploaded", sortable: true, accessor: "uploaded_at", render: (d) => (d.uploaded_at ? new Date(d.uploaded_at).toLocaleDateString() : "—") },
    { key: "status", header: "Status", accessor: "status", render: (d) => <StatusBadge status={d.status} /> },
    {
      key: "actions",
      header: "Review",
      render: (d) => (
        <div style={{ display: "flex", gap: "6px" }}>
          <button type="button" className="adm-btn adm-btn-secondary" style={{ padding: "5px 10px", fontSize: "12px" }} onClick={() => handleInspect(d)}>
            <FiEye /> Inspect
          </button>
          {d.status === "pending" && (
            <>
              <button type="button" className="adm-btn adm-btn-primary" style={{ padding: "5px 8px" }} title="Approve" onClick={() => handleDecision(d.id, "verify")}>
                <FiCheck />
              </button>
              <button type="button" className="adm-btn adm-btn-danger" style={{ padding: "5px 8px" }} title="Reject" onClick={() => setRejectTarget(d)}>
                <FiX />
              </button>
            </>
          )}
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="adm-page-header">
        <div>
          <h1 className="adm-page-title">Verification Center</h1>
          <p className="adm-page-subtitle">Authenticated CNIC and employee document audit with private file streaming and OCR inspection.</p>
        </div>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          <button type="button" className={`adm-btn ${scope === "cnic" ? "adm-btn-primary" : "adm-btn-secondary"}`} onClick={() => setScope("cnic")}>
            <FiShield /> CNIC Queue
          </button>
          <button type="button" className={`adm-btn ${scope === "documents" ? "adm-btn-primary" : "adm-btn-secondary"}`} onClick={() => setScope("documents")}>
            Employee Documents
          </button>
          <button type="button" className={`adm-btn ${scope === "all" ? "adm-btn-primary" : "adm-btn-secondary"}`} onClick={() => setScope("all")}>
            All
          </button>
          <button type="button" className="adm-btn adm-btn-secondary" onClick={load}><FiRefreshCw /></button>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={docs}
        loading={loading}
        error={error}
        onRetry={load}
        searchPlaceholder="Search applicant name or document number..."
        filterSlot={
          <SelectInput
            style={{ width: "150px" }}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            options={[
              { value: "all", label: "All Statuses" },
              { value: "pending", label: "Pending" },
              { value: "verified", label: "Approved" },
              { value: "rejected", label: "Rejected" },
            ]}
          />
        }
      />

      {selectedDoc && (
        <div className="modal-overlay" onClick={() => setSelectedDoc(null)}>
          <div className="modal-content" style={{ maxWidth: "560px" }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
              <h3 style={{ margin: 0 }}>Audit: {selectedDoc.applicant_name}</h3>
              <button type="button" className="adm-icon-btn" onClick={() => setSelectedDoc(null)}><FiX /></button>
            </div>
            <div style={{ fontSize: "13px", color: "var(--adm-text-secondary)", marginBottom: "12px" }}>
              <strong>Type:</strong> {selectedDoc.doc_type?.toUpperCase()} • <strong>No:</strong> {selectedDoc.doc_number || "N/A"} •{" "}
              <StatusBadge status={selectedDoc.status} />
            </div>

            <div style={{ borderRadius: "10px", border: "1px solid var(--adm-border)", background: "var(--adm-surface-subtle)", minHeight: "200px", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", marginBottom: "14px" }}>
              {previewUrl ? (
                <img src={previewUrl} alt="Protected Document" style={{ maxWidth: "100%", maxHeight: "320px", objectFit: "contain" }} />
              ) : (
                <span style={{ fontSize: "12.5px", color: "var(--adm-text-muted)", padding: "20px", textAlign: "center" }}>
                  {previewError || "Loading authenticated document preview..."}
                </span>
              )}
            </div>

            {selectedDoc.ocr_extracted_text && (
              <div style={{ padding: "10px 12px", borderRadius: "8px", background: "var(--adm-surface-subtle)", fontSize: "12px", marginBottom: "14px" }}>
                <strong>OCR Extracted Text:</strong>
                <pre style={{ margin: "6px 0 0 0", whiteSpace: "pre-wrap", fontFamily: "inherit" }}>{selectedDoc.ocr_extracted_text}</pre>
              </div>
            )}

            <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px" }}>
              <button type="button" className="adm-btn adm-btn-danger" onClick={() => setRejectTarget(selectedDoc)}>
                <FiX /> Reject
              </button>
              <button type="button" className="adm-btn adm-btn-primary" onClick={() => handleDecision(selectedDoc.id, "verify")}>
                <FiCheck /> Approve Document
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(rejectTarget)}
        title={`Reject Document #${rejectTarget?.id || ""}`}
        description="The applicant will be notified of this rejection. Provide a clear reason so they can re-submit."
        confirmLabel="Reject Document"
        variant="danger"
        requireReason
        reasonLabel="Rejection Reason"
        onConfirm={(reason) => handleDecision(rejectTarget.id, "reject", reason)}
        onCancel={() => setRejectTarget(null)}
      />
    </div>
  );
}
