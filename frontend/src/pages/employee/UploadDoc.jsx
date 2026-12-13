// frontend/src/pages/employee/UploadDoc.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "../../context/ToastContext";
import { FiUpload, FiFileText, FiArrowRight } from "react-icons/fi";
import "../../styles/dashboard.css";

export default function UploadDoc() {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [form, setForm] = useState({ docType: "CNIC", docNumber: "", file: null });

  const handleSubmit = (e) => {
    e.preventDefault();
    showToast("Document submitted for admin verification successfully!", "success");
    navigate("/employee/documents");
  };

  return (
    <div className="dashboard-content">
      <div className="dash-card-header">
        <div>
          <h2>Upload Verification Document</h2>
          <p style={{ color: "#64748b", fontSize: "14px" }}>Upload clear copies of your CNIC, police verification, or driving license.</p>
        </div>
      </div>

      <div className="dash-card" style={{ maxWidth: "600px" }}>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div className="auth-input-group">
            <label>Document Category</label>
            <select
              className="select-field"
              value={form.docType}
              onChange={(e) => setForm({ ...form, docType: e.target.value })}
            >
              <option value="CNIC">National Identity Card (CNIC)</option>
              <option value="Police Certificate">Police Clearance Certificate</option>
              <option value="Driving License">Driving License</option>
              <option value="Medical Record">Medical Fitness Certificate</option>
            </select>
          </div>

          <div className="auth-input-group">
            <label>Document Number / Reference</label>
            <input
              type="text"
              placeholder="e.g. 35202-1234567-1"
              value={form.docNumber}
              onChange={(e) => setForm({ ...form, docNumber: e.target.value })}
              required
              className="select-field"
            />
          </div>

          <div className="auth-input-group">
            <label>Upload Document File (JPG, PNG, PDF)</label>
            <div style={{ border: "2px dashed #cbd5e1", padding: "30px", borderRadius: "14px", textAlign: "center", background: "#f8fafc", cursor: "pointer" }}>
              <FiUpload style={{ fontSize: "32px", color: "#00796b", marginBottom: "10px" }} />
              <p style={{ fontSize: "14px", fontWeight: 600, color: "#334155" }}>Click or drag file to upload</p>
              <span style={{ fontSize: "12px", color: "#94a3b8" }}>Maximum file size: 5MB</span>
              <input type="file" required style={{ marginTop: "12px" }} />
            </div>
          </div>

          <button type="submit" className="he-btn he-btn-primary" style={{ marginTop: "10px" }}>
            Submit Document For Audit <FiArrowRight />
          </button>
        </form>
      </div>
    </div>
  );
}
