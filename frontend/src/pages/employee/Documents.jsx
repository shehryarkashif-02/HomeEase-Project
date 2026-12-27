// frontend/src/pages/employee/Documents.jsx
// Live PostgreSQL CNIC & Document Upload + Verification Status Tracker
import React, { useState, useEffect, useCallback } from "react";
import { portalApi } from "../../services/portalApi";
import { extractApiError } from "../../services/adminApi";
import { useToast } from "../../context/ToastContext";
import { DataTable, StatusBadge, FormField, SelectInput, TextInput } from "../../components/admin/ui";
import { FiUpload, FiRefreshCw } from "react-icons/fi";
import "../../styles/admin.css";

export default function Documents() {
  const { showToast } = useToast();
  const [docs, setDocs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [uploading, setUploading] = useState(false);

  const [docType, setDocType] = useState("cnic");
  const [docNumber, setDocNumber] = useState("");
  const [file, setFile] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await portalApi.getEmployeeDocuments();
      setDocs(res.data || []);
    } catch (err) {
      setError(extractApiError(err, "Unable to fetch your documents."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleUpload = async (e) => {
    e.preventDefault();
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("doc_type", docType);
      fd.append("doc_number", docNumber);
      if (file) fd.append("document", file);

      const res = await portalApi.uploadDocument(fd);
      showToast(res.message || "Document uploaded for verification", "success");
      setDocNumber("");
      setFile(null);
      load();
    } catch (err) {
      showToast(extractApiError(err, "Document upload failed."), "error");
    } finally {
      setUploading(false);
    }
  };

  const columns = [
    { key: "id", header: "ID", accessor: "id", render: (d) => <strong>#{d.id}</strong> },
    { key: "doc_type", header: "Document Type", accessor: "doc_type", render: (d) => <StatusBadge status={d.doc_type} variant="accent" /> },
    { key: "doc_number", header: "Document Number", accessor: "doc_number", render: (d) => d.doc_number || "—" },
    { key: "status", header: "Verification Status", accessor: "status", render: (d) => <StatusBadge status={d.status} /> },
    { key: "rejection_reason", header: "Admin Note", accessor: "rejection_reason", render: (d) => d.rejection_reason || "—" },
    { key: "uploaded_at", header: "Uploaded", accessor: "uploaded_at", render: (d) => (d.uploaded_at ? new Date(d.uploaded_at).toLocaleDateString() : "—") },
  ];

  return (
    <div className="dashboard-content">
      <div className="adm-page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1 className="adm-page-title">CNIC &amp; Verification Documents</h1>
          <p className="adm-page-subtitle">Upload your CNIC or certificates for secure review in the Admin Verification Center.</p>
        </div>
        <button type="button" className="adm-btn adm-btn-secondary" onClick={load}><FiRefreshCw /> Refresh</button>
      </div>

      <div className="adm-card" style={{ padding: "22px" }}>
        <h3 style={{ margin: "0 0 14px 0", fontSize: "15px", fontWeight: 700 }}>Upload Document</h3>
        <form onSubmit={handleUpload} style={{ display: "grid", gap: "12px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px" }}>
            <FormField label="Document Type">
              <SelectInput
                value={docType}
                onChange={(e) => setDocType(e.target.value)}
                options={[
                  { value: "cnic", label: "CNIC (National ID)" },
                  { value: "police_clearance", label: "Police Clearance" },
                  { value: "driving_license", label: "Driving License" },
                  { value: "certificate", label: "Training Certificate" },
                ]}
              />
            </FormField>
            <FormField label="Document / CNIC Number" required>
              <TextInput required placeholder="e.g. 61101-1234567-1" value={docNumber} onChange={(e) => setDocNumber(e.target.value)} />
            </FormField>
            <FormField label="Image File (PNG / JPEG, max 2MB)">
              <input type="file" accept="image/png,image/jpeg" className="adm-input" onChange={(e) => setFile(e.target.files?.[0] || null)} />
            </FormField>
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <button type="submit" className="adm-btn adm-btn-primary" disabled={uploading}>
              <FiUpload /> {uploading ? "Uploading..." : "Submit for Verification"}
            </button>
          </div>
        </form>
      </div>

      <DataTable columns={columns} data={docs} loading={loading} error={error} onRetry={load} searchPlaceholder="Search documents..." />
    </div>
  );
}
