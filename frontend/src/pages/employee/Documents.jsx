// frontend/src/pages/employee/Documents.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { FiFileText, FiCheckCircle, FiUpload, FiPlusCircle } from "react-icons/fi";
import "../../styles/dashboard.css";

export default function Documents() {
  const navigate = useNavigate();

  const docs = [
    { id: 1, type: "CNIC Front & Back", number: "35202-1234567-1", status: "Approved", date: "2026-08-01" },
    { id: 2, type: "Police Character Certificate", number: "PCC-9921", status: "Approved", date: "2026-08-05" },
    { id: 3, type: "Driving License", number: "DL-88219", status: "Pending Audit", date: "2026-08-25" }
  ];

  return (
    <div className="dashboard-content">
      <div className="dash-card-header">
        <div>
          <h2>My Document Verifications</h2>
          <p style={{ color: "#64748b", fontSize: "14px" }}>CNIC card, police certificate, and skill verification statuses.</p>
        </div>
        <button className="he-btn he-btn-primary" onClick={() => navigate("/employee/upload-docs")}>
          <FiUpload /> Upload New Document
        </button>
      </div>

      <div className="dash-card">
        <div className="table-responsive">
          <table className="he-table">
            <thead>
              <tr>
                <th>Document Type</th>
                <th>Reference Number</th>
                <th>Upload Date</th>
                <th>Verification Status</th>
              </tr>
            </thead>
            <tbody>
              {docs.map((d) => (
                <tr key={d.id}>
                  <td><strong>{d.type}</strong></td>
                  <td>{d.number}</td>
                  <td>{d.date}</td>
                  <td>
                    <span className={`he-badge ${d.status === "Approved" ? "he-badge-success" : "he-badge-warning"}`}>
                      {d.status.toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
