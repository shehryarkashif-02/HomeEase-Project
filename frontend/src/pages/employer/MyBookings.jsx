// frontend/src/pages/employer/MyBookings.jsx
import React, { useState } from "react";
import { initialBookings } from "../../data/mockData";
import { useToast } from "../../context/ToastContext";
import EmptyState from "../../components/common/EmptyState";
import { FiCalendar, FiSearch, FiCheckCircle, FiXCircle, FiEye } from "react-icons/fi";
import "../../styles/dashboard.css";

export default function MyBookings() {
  const { showToast } = useToast();
  const [bookings, setBookings] = useState(initialBookings);
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedBooking, setSelectedBooking] = useState(null);

  const filtered = statusFilter === "All"
    ? bookings
    : bookings.filter((b) => b.status === statusFilter);

  const handleCancelBooking = (id) => {
    setBookings((prev) => prev.map((b) => b.id === id ? { ...b, status: "cancelled" } : b));
    showToast(`Booking ${id} cancelled successfully`, "info");
    setSelectedBooking(null);
  };

  return (
    <div className="dashboard-content">
      <div className="dash-card-header">
        <div>
          <h2>My Bookings & Hires</h2>
          <p style={{ color: "#64748b", fontSize: "14px" }}>Track booking status, helper assignments, and service schedules.</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        {["All", "confirmed", "pending", "completed", "cancelled"].map((st) => (
          <button
            key={st}
            className={`he-btn ${statusFilter === st ? "he-btn-primary" : "he-btn-outline"}`}
            style={{ padding: "6px 16px", fontSize: "13px" }}
            onClick={() => setStatusFilter(st)}
          >
            {st.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Bookings Table */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={FiCalendar}
          title="No bookings found"
          description="You do not have any active or past bookings matching this status filter."
        />
      ) : (
        <div className="dash-card">
          <div className="table-responsive">
            <table className="he-table">
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Service</th>
                  <th>Helper Name</th>
                  <th>Date & Time Slot</th>
                  <th>Total Cost</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((b) => (
                  <tr key={b.id}>
                    <td><strong>{b.id}</strong></td>
                    <td>{b.service}</td>
                    <td>{b.providerName}</td>
                    <td>{b.date} ({b.timeSlot || "Full Day"})</td>
                    <td><strong>Rs. {b.price}</strong></td>
                    <td>
                      <span className={`he-badge ${
                        b.status === "confirmed" ? "he-badge-success" :
                        b.status === "pending" ? "he-badge-warning" :
                        b.status === "completed" ? "he-badge-info" : "he-badge-danger"
                      }`}>
                        {b.status.toUpperCase()}
                      </span>
                    </td>
                    <td>
                      <button className="he-btn he-btn-outline" style={{ padding: "4px 10px", fontSize: "12px" }} onClick={() => setSelectedBooking(b)}>
                        <FiEye /> View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* View Booking Details Modal */}
      {selectedBooking && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "16px" }}>Booking Summary ({selectedBooking.id})</h3>

            <div style={{ backgroundColor: "#f8fafc", padding: "16px", borderRadius: "14px", marginBottom: "20px", fontSize: "14px" }}>
              <p><strong>Service:</strong> {selectedBooking.service}</p>
              <p><strong>Assigned Staff:</strong> {selectedBooking.providerName}</p>
              <p><strong>City / Locality:</strong> {selectedBooking.city}</p>
              <p><strong>Scheduled Date:</strong> {selectedBooking.date}</p>
              <p><strong>Total Amount:</strong> Rs. {selectedBooking.price}</p>
              <p><strong>Current Status:</strong> <span className="he-badge he-badge-success">{selectedBooking.status.toUpperCase()}</span></p>
            </div>

            <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end" }}>
              {selectedBooking.status !== "cancelled" && (
                <button className="he-btn he-btn-danger" onClick={() => handleCancelBooking(selectedBooking.id)}>
                  Cancel Booking
                </button>
              )}
              <button className="he-btn he-btn-outline" onClick={() => setSelectedBooking(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
