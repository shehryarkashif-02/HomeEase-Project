// frontend/src/pages/employer/Payments.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useToast } from "../../context/ToastContext";
import {
  FiCreditCard,
  FiDownload,
  FiCheckCircle,
  FiClock,
  FiPlusCircle,
  FiDollarSign,
  FiUser,
  FiEye,
  FiX,
  FiSend
} from "react-icons/fi";
import "../../styles/dashboard.css";

export default function EmployerPayments() {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState("Payroll"); // "Payroll" or "Invoices"

  const [staffPayroll, setStaffPayroll] = useState([
    {
      id: "PAY-AUG-01",
      helperName: "Fatima Bibi",
      role: "House Maid & Cleaning",
      month: "August 2026",
      baseSalary: 25000,
      bonus: 2000,
      totalAmount: 27000,
      paymentMethod: "JazzCash Direct (0311-1234567)",
      status: "Pending Payment",
      date: "Due Aug 31, 2026"
    },
    {
      id: "PAY-AUG-02",
      helperName: "Tariq Mahmood",
      role: "Home Chef & Cooking",
      month: "August 2026",
      baseSalary: 15000,
      bonus: 500,
      totalAmount: 15500,
      paymentMethod: "Bank Transfer (HBL Account)",
      status: "Paid",
      date: "Paid on Aug 28, 2026"
    }
  ]);

  const [serviceInvoices] = useState([
    {
      invoiceNo: "HE-INV-2026-08",
      description: "HomeEase Platform Service & Staff CNIC Verification Fee",
      date: "2026-08-01",
      method: "Debit Card (Visa)",
      amount: 3500,
      status: "Paid"
    }
  ]);

  const [payModal, setPayModal] = useState(null);
  const [receiptModal, setReceiptModal] = useState(null);

  const handleConfirmSalaryPayment = () => {
    showToast(`Salary payment of Rs. ${payModal.totalAmount.toLocaleString()} successfully sent to ${payModal.helperName}!`, "success");
    setStaffPayroll(prev => prev.map(p => p.id === payModal.id ? { ...p, status: "Paid", date: "Paid Just Now" } : p));
    setPayModal(null);
  };

  const handleDownloadReceipt = (item) => {
    showToast(`Downloading payment receipt for ${item.helperName || item.invoiceNo}...`, "info");
  };

  return (
    <div className="dashboard-content">
      {/* Employer Header (Payer Role) */}
      <motion.div
        className="dash-welcome-banner"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div>
          <h2>Pay Helper Salaries & Manage Billing</h2>
          <p>Disburse monthly salary payments directly to your hired domestic helpers via JazzCash, Easypaisa, or Bank Transfer.</p>
        </div>
        <button className="he-btn he-btn-primary" onClick={() => showToast("Downloading annual tax expense report...", "info")}>
          <FiDownload /> Expense Tax Summary
        </button>
      </motion.div>

      {/* Payer Summary Metrics */}
      <div className="metrics-grid">
        <div className="metric-card-modern">
          <div className="mc-icon" style={{ backgroundColor: "#e0f2f1", color: "#00796b" }}><FiDollarSign /></div>
          <div><span className="mc-title">August Total Salary Due</span><h3 className="mc-val">Rs. 42,500</h3></div>
        </div>
        <div className="metric-card-modern">
          <div className="mc-icon" style={{ backgroundColor: "#dcfce7", color: "#15803d" }}><FiCheckCircle /></div>
          <div><span className="mc-title">Paid Salaries</span><h3 className="mc-val">1 Paid (Rs. 15,500)</h3></div>
        </div>
        <div className="metric-card-modern">
          <div className="mc-icon" style={{ backgroundColor: "#fef3c7", color: "#b45309" }}><FiClock /></div>
          <div><span className="mc-title">Pending Salary Due</span><h3 className="mc-val">1 Pending (Rs. 27,000)</h3></div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div style={{ display: "flex", gap: "12px", margin: "10px 0 20px 0" }}>
        <button
          className={`he-btn ${activeTab === "Payroll" ? "he-btn-primary" : "he-btn-outline"}`}
          onClick={() => setActiveTab("Payroll")}
        >
          <FiUser /> Pay Helper Salaries
        </button>
        <button
          className={`he-btn ${activeTab === "Invoices" ? "he-btn-primary" : "he-btn-outline"}`}
          onClick={() => setActiveTab("Invoices")}
        >
          <FiCreditCard /> HomeEase Service Fees
        </button>
      </div>

      {/* TAB 1: Pay Helper Salaries Table */}
      {activeTab === "Payroll" && (
        <div className="dash-card">
          <div className="dash-card-header">
            <h3>Hired Domestic Staff Monthly Payroll</h3>
          </div>

          <div className="table-responsive">
            <table className="he-table">
              <thead>
                <tr>
                  <th>Payroll Ref</th>
                  <th>Hired Helper Name</th>
                  <th>Month</th>
                  <th>Base Salary</th>
                  <th>Punctuality Bonus</th>
                  <th>Total Amount Due</th>
                  <th>Status</th>
                  <th>Pay Salary Action</th>
                </tr>
              </thead>
              <tbody>
                {staffPayroll.map((item) => (
                  <tr key={item.id}>
                    <td><strong>{item.id}</strong></td>
                    <td>
                      <strong>{item.helperName}</strong>
                      <span style={{ fontSize: "12px", color: "#64748b", display: "block" }}>{item.role}</span>
                    </td>
                    <td>{item.month}</td>
                    <td>Rs. {item.baseSalary.toLocaleString()}</td>
                    <td><span style={{ color: "#15803d", fontWeight: 700 }}>+Rs. {item.bonus.toLocaleString()}</span></td>
                    <td><strong style={{ fontSize: "16px", color: "#00796b" }}>Rs. {item.totalAmount.toLocaleString()}</strong></td>
                    <td>
                      <span className={`he-badge ${item.status === "Paid" ? "he-badge-success" : "he-badge-warning"}`}>
                        {item.status.toUpperCase()}
                      </span>
                    </td>
                    <td>
                      {item.status === "Pending Payment" ? (
                        <button className="he-btn he-btn-primary" style={{ padding: "6px 14px", fontSize: "13px" }} onClick={() => setPayModal(item)}>
                          <FiSend /> Pay Salary Now
                        </button>
                      ) : (
                        <div style={{ display: "flex", gap: "6px" }}>
                          <button className="he-btn he-btn-outline" style={{ padding: "4px 10px", fontSize: "12px" }} onClick={() => setReceiptModal(item)}>
                            <FiEye /> View Receipt
                          </button>
                          <button className="he-btn he-btn-primary" style={{ padding: "4px 10px", fontSize: "12px" }} onClick={() => handleDownloadReceipt(item)}>
                            <FiDownload />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: Service Invoices Table */}
      {activeTab === "Invoices" && (
        <div className="dash-card">
          <div className="dash-card-header">
            <h3>HomeEase Subscription & Platform Receipts</h3>
          </div>

          <div className="table-responsive">
            <table className="he-table">
              <thead>
                <tr>
                  <th>Invoice No</th>
                  <th>Description</th>
                  <th>Date</th>
                  <th>Payment Method</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Receipt</th>
                </tr>
              </thead>
              <tbody>
                {serviceInvoices.map((inv) => (
                  <tr key={inv.invoiceNo}>
                    <td><strong>{inv.invoiceNo}</strong></td>
                    <td>{inv.description}</td>
                    <td>{inv.date}</td>
                    <td>{inv.method}</td>
                    <td><strong style={{ color: "#00796b" }}>Rs. {inv.amount.toLocaleString()}</strong></td>
                    <td><span className="he-badge he-badge-success">{inv.status.toUpperCase()}</span></td>
                    <td>
                      <button className="he-btn he-btn-outline" style={{ padding: "4px 10px", fontSize: "12px" }} onClick={() => handleDownloadReceipt(inv)}>
                        <FiDownload /> PDF Receipt
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Pay Helper Salary Action Modal */}
      {payModal && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: "520px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <h3 style={{ fontSize: "20px", fontWeight: 700 }}>Pay Monthly Salary to {payModal.helperName}</h3>
              <FiX style={{ cursor: "pointer", fontSize: "20px" }} onClick={() => setPayModal(null)} />
            </div>

            <div style={{ background: "#f8fafc", padding: "18px", borderRadius: "16px", marginBottom: "20px", fontSize: "14px", border: "1px solid #e2e8f0" }}>
              <p style={{ margin: "4px 0" }}><strong>Helper Role:</strong> {payModal.role}</p>
              <p style={{ margin: "4px 0" }}><strong>Salary Month:</strong> {payModal.month}</p>
              <p style={{ margin: "4px 0" }}><strong>Base Monthly Salary:</strong> Rs. {payModal.baseSalary.toLocaleString()}</p>
              <p style={{ margin: "4px 0" }}><strong>Punctuality Bonus:</strong> <span style={{ color: "#15803d", fontWeight: 700 }}>+Rs. {payModal.bonus.toLocaleString()}</span></p>
              <div style={{ borderTop: "1px solid #cbd5e1", paddingTop: "10px", marginTop: "10px", fontWeight: 800, fontSize: "18px", color: "#00796b" }}>
                <span>Total Amount to Pay: Rs. {payModal.totalAmount.toLocaleString()}</span>
              </div>
            </div>

            <div className="auth-input-group" style={{ marginBottom: "20px" }}>
              <label>Select Salary Transfer Method</label>
              <select className="select-field">
                <option value="JazzCash">JazzCash Wallet (Instant to {payModal.helperName})</option>
                <option value="Easypaisa">Easypaisa Mobile Account</option>
                <option value="HBL">Direct Bank Transfer (HBL / Meezan)</option>
              </select>
            </div>

            <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end" }}>
              <button className="he-btn he-btn-outline" onClick={() => setPayModal(null)}>Cancel</button>
              <button className="he-btn he-btn-primary" onClick={handleConfirmSalaryPayment}>
                <FiSend /> Transfer Salary Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Salary Receipt Modal */}
      {receiptModal && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: "500px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <h3 style={{ fontSize: "20px", fontWeight: 700 }}>Salary Transfer Confirmation</h3>
              <FiX style={{ cursor: "pointer", fontSize: "20px" }} onClick={() => setReceiptModal(null)} />
            </div>

            <div style={{ background: "#f8fafc", padding: "16px", borderRadius: "14px", marginBottom: "20px", fontSize: "14px" }}>
              <p><strong>Payroll ID:</strong> {receiptModal.id}</p>
              <p><strong>Paid To Helper:</strong> {receiptModal.helperName} ({receiptModal.role})</p>
              <p><strong>Transfer Status:</strong> <span className="he-badge he-badge-success">PAID</span></p>
              <p><strong>Transfer Channel:</strong> {receiptModal.paymentMethod}</p>
              <div style={{ marginTop: "12px", borderTop: "1px solid #cbd5e1", paddingTop: "10px", fontWeight: 800, fontSize: "16px", color: "#00796b" }}>
                <span>Amount Paid: Rs. {receiptModal.totalAmount.toLocaleString()}</span>
              </div>
            </div>

            <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end" }}>
              <button className="he-btn he-btn-outline" onClick={() => setReceiptModal(null)}>Close</button>
              <button className="he-btn he-btn-primary" onClick={() => handleDownloadReceipt(receiptModal)}>
                <FiDownload /> Download Slip
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
