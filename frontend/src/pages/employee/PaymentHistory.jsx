// frontend/src/pages/employee/PaymentHistory.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useToast } from "../../context/ToastContext";
import {
  FiCreditCard,
  FiDollarSign,
  FiDownload,
  FiCheckCircle,
  FiClock,
  FiTrendingUp,
  FiAward,
  FiEye,
  FiX
} from "react-icons/fi";
import "../../styles/dashboard.css";

export default function EmployeePaymentHistory() {
  const { showToast } = useToast();
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedReceipt, setSelectedReceipt] = useState(null);

  const receivedPayouts = [
    {
      id: "REC-AUG-01",
      date: "2026-08-30",
      salaryMonth: "August 2026",
      payerEmployer: "Ahmed Ali (Sector F-7/2, Islamabad)",
      transferChannel: "JazzCash Direct Deposit",
      baseSalary: 25000,
      bonus: 2000,
      netAmountReceived: 27000,
      status: "Received"
    },
    {
      id: "REC-JUL-01",
      date: "2026-08-01",
      salaryMonth: "July 2026",
      payerEmployer: "Ahmed Ali (Sector F-7/2, Islamabad)",
      transferChannel: "Direct Bank Deposit (HBL)",
      baseSalary: 25000,
      bonus: 1500,
      netAmountReceived: 26500,
      status: "Received"
    },
    {
      id: "REC-JUN-01",
      date: "2026-07-01",
      salaryMonth: "June 2026",
      payerEmployer: "Ahmed Ali (Sector F-7/2, Islamabad)",
      transferChannel: "Easypaisa Direct Deposit",
      baseSalary: 25000,
      bonus: 1000,
      netAmountReceived: 26000,
      status: "Received"
    }
  ];

  const filteredPayouts = statusFilter === "All"
    ? receivedPayouts
    : receivedPayouts.filter(p => p.status === statusFilter);

  const handleDownloadPayslip = (item) => {
    showToast(`Downloading Salary Payslip Receipt #${item.id}...`, "info");
  };

  return (
    <div className="dashboard-content">
      {/* Employee Header (Receiver Role) */}
      <motion.div
        className="dash-welcome-banner"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div>
          <h2>My Received Salary Payouts & Earnings</h2>
          <p>Track monthly salary payments received from your employer, view bonus breakdowns, and download payslips.</p>
        </div>
        <button className="he-btn he-btn-primary" onClick={() => showToast("Downloading annual earnings statement...", "info")}>
          <FiDownload /> Download Earnings Statement
        </button>
      </motion.div>

      {/* Receiver Metrics Grid */}
      <div className="metrics-grid">
        <div className="metric-card-modern">
          <div className="mc-icon" style={{ backgroundColor: "#dcfce7", color: "#15803d" }}><FiDollarSign /></div>
          <div><span className="mc-title">August Salary Received</span><h3 className="mc-val">Rs. 27,000</h3></div>
        </div>
        <div className="metric-card-modern">
          <div className="mc-icon" style={{ backgroundColor: "#e0f2f1", color: "#00796b" }}><FiTrendingUp /></div>
          <div><span className="mc-title">Total Earnings Received</span><h3 className="mc-val">Rs. 218,000</h3></div>
        </div>
        <div className="metric-card-modern">
          <div className="mc-icon" style={{ backgroundColor: "#fef3c7", color: "#b45309" }}><FiAward /></div>
          <div><span className="mc-title">Punctuality Bonuses Earned</span><h3 className="mc-val">Rs. 4,500 Total</h3></div>
        </div>
        <div className="metric-card-modern">
          <div className="mc-icon" style={{ backgroundColor: "#dbeafe", color: "#1d4ed8" }}><FiClock /></div>
          <div><span className="mc-title">Next Salary Due Date</span><h3 className="mc-val">Sept 30, 2026</h3></div>
        </div>
      </div>

      {/* Received Salary Payouts History Table */}
      <div className="dash-card">
        <div className="dash-card-header">
          <div>
            <h3>Received Salary Disbursements</h3>
            <p style={{ color: "#64748b", fontSize: "13px" }}>Direct deposits sent by your employer to your JazzCash / Bank account.</p>
          </div>
        </div>

        <div className="table-responsive">
          <table className="he-table">
            <thead>
              <tr>
                <th>Payout Ref</th>
                <th>Salary Month</th>
                <th>Payer Employer</th>
                <th>Deposit Channel</th>
                <th>Base Salary</th>
                <th>Bonus</th>
                <th>Net Amount Received</th>
                <th>Status</th>
                <th>Payslip</th>
              </tr>
            </thead>
            <tbody>
              {filteredPayouts.map((item) => (
                <tr key={item.id}>
                  <td><strong>{item.id}</strong></td>
                  <td>{item.salaryMonth}</td>
                  <td>{item.payerEmployer}</td>
                  <td><FiCreditCard style={{ color: "#00796b", verticalAlign: "middle" }} /> {item.transferChannel}</td>
                  <td>Rs. {item.baseSalary.toLocaleString()}</td>
                  <td><span style={{ color: "#15803d", fontWeight: 700 }}>+Rs. {item.bonus.toLocaleString()}</span></td>
                  <td><strong style={{ fontSize: "16px", color: "#15803d" }}>+Rs. {item.netAmountReceived.toLocaleString()}</strong></td>
                  <td>
                    <span className="he-badge he-badge-success">
                      {item.status.toUpperCase()}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: "6px" }}>
                      <button className="he-btn he-btn-outline" style={{ padding: "4px 10px", fontSize: "12px" }} onClick={() => setSelectedReceipt(item)}>
                        <FiEye /> View
                      </button>
                      <button className="he-btn he-btn-primary" style={{ padding: "4px 10px", fontSize: "12px" }} onClick={() => handleDownloadPayslip(item)}>
                        <FiDownload />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Received Salary Details Modal */}
      {selectedReceipt && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: "500px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <h3 style={{ fontSize: "20px", fontWeight: 700 }}>Salary Payout Receipt ({selectedReceipt.id})</h3>
              <FiX style={{ cursor: "pointer", fontSize: "20px" }} onClick={() => setSelectedReceipt(null)} />
            </div>

            <div style={{ background: "#f8fafc", padding: "18px", borderRadius: "16px", marginBottom: "20px", fontSize: "14px", border: "1px solid #e2e8f0" }}>
              <p><strong>Salary Month:</strong> {selectedReceipt.salaryMonth}</p>
              <p><strong>Paid By Employer:</strong> {selectedReceipt.payerEmployer}</p>
              <p><strong>Deposit Channel:</strong> {selectedReceipt.transferChannel}</p>
              <p><strong>Date Received:</strong> {selectedReceipt.date}</p>

              <div style={{ background: "#ffffff", padding: "14px", borderRadius: "12px", border: "1px solid #cbd5e1", marginTop: "12px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                  <span>Base Monthly Salary:</span>
                  <span>Rs. {selectedReceipt.baseSalary.toLocaleString()}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px", color: "#15803d" }}>
                  <span>Punctuality Reward:</span>
                  <span>+Rs. {selectedReceipt.bonus.toLocaleString()}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #e2e8f0", paddingTop: "8px", fontWeight: 800, fontSize: "16px", color: "#15803d" }}>
                  <span>Net Amount Deposited:</span>
                  <span>+Rs. {selectedReceipt.netAmountReceived.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end" }}>
              <button className="he-btn he-btn-outline" onClick={() => setSelectedReceipt(null)}>Close</button>
              <button className="he-btn he-btn-primary" onClick={() => handleDownloadPayslip(selectedReceipt)}>
                <FiDownload /> Download PDF Slip
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
