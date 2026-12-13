// frontend/src/pages/admin/VerifyCNIC.jsx
import React, { useState } from "react";
import { useToast } from "../../context/ToastContext";
import { FiCheck, FiX, FiEye } from "react-icons/fi";
import "../../styles/dashboard.css";

export default function VerifyCNIC() {
  const { showToast } = useToast();
  const [queue, setQueue] = useState([
    { id: 1, name: "Fatima Bibi", cnic: "35202-1234567-1", city: "Islamabad", status: "Pending", date: "2026-08-30" },
    { id: 2, name: "Tariq Mahmood", cnic: "61101-9876543-2", city: "Islamabad", status: "Pending", date: "2026-08-29" },
    { id: 3, name: "Ali Raza", cnic: "42101-1111111-3", city: "Rawalpindi", status: "Approved", date: "2026-08-28" }
  ]);
  const [selectedDoc, setSelectedDoc] = useState(null);

  const handleAction = (id, newStatus) => {
    setQueue((prev) => prev.map((q) => q.id === id ? { ...q, status: newStatus } : q));
    showToast(`CNIC document status updated to ${newStatus}`, newStatus === "Approved" ? "success" : "warning");
    setSelectedDoc(null);
  };

  return (
    <div className="dashboard-content">
      <div className="dash-card-header">
        <div>
          <h2>CNIC Document Verification Audit</h2>
          <p style={{ color: "#64748b", fontSize: "14px" }}>Verify National Identity Cards submitted by domestic staff before activation.</p>
        </div>
      </div>

      <div className="dash-card">
        <div className="table-responsive">
          <table className="he-table">
            <thead>
              <tr>
                <th>Applicant Name</th>
                <th>CNIC Number</th>
                <th>City</th>
                <th>Submission Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {queue.map((item) => (
                <tr key={item.id}>
                  <td><strong>{item.name}</strong></td>
                  <td>{item.cnic}</td>
                  <td>{item.city}</td>
                  <td>{item.date}</td>
                  <td>
                    <span className={`he-badge ${item.status === "Approved" ? "he-badge-success" : "he-badge-warning"}`}>
                      {item.status.toUpperCase()}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <button className="he-btn he-btn-outline" style={{ padding: "4px 10px", fontSize: "12px" }} onClick={() => setSelectedDoc(item)}>
                        <FiEye /> Audit Image
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Audit Image Modal */}
      {selectedDoc && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "12px" }}>CNIC Audit: {selectedDoc.name}</h3>
            <p style={{ fontSize: "14px", color: "#64748b", marginBottom: "16px" }}>CNIC No: {selectedDoc.cnic}</p>

            <div style={{ background: "#e2e8f0", height: "200px", borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center", color: "#475569", fontWeight: 700, marginBottom: "20px" }}>
              [ Simulated CNIC Front & Back Image View ]
            </div>

            <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end" }}>
              <button className="he-btn he-btn-danger" onClick={() => handleAction(selectedDoc.id, "Rejected")}>
                <FiX /> Reject CNIC
              </button>
              <button className="he-btn he-btn-primary" onClick={() => handleAction(selectedDoc.id, "Approved")}>
                <FiCheck /> Approve CNIC
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
