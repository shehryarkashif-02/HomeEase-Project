// frontend/src/pages/employer/HireEmployee.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { initialProviders } from "../../data/mockData";
import { useToast } from "../../context/ToastContext";
import { FiSearch, FiMapPin, FiStar, FiCheckCircle, FiPlusCircle, FiX } from "react-icons/fi";
import "../../styles/dashboard.css";

export default function HireEmployee() {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedService, setSelectedService] = useState("All");
  const [bookingModal, setBookingModal] = useState(null);

  const filteredProviders = initialProviders.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.locality.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesService = selectedService === "All" || p.service.toLowerCase().includes(selectedService.toLowerCase());
    return matchesSearch && matchesService;
  });

  const handleConfirmHire = () => {
    showToast(`Booking request sent to ${bookingModal.name}! Status: Confirmed`, "success");
    setBookingModal(null);
    navigate("/employer/bookings");
  };

  return (
    <div className="dashboard-content">
      <div className="dash-card-header" style={{ marginBottom: "20px" }}>
        <div>
          <h2>Hire Verified Domestic Helper</h2>
          <p style={{ color: "#64748b", fontSize: "14px" }}>Filter available service staff by skill, location, and hourly rate.</p>
        </div>
      </div>

      {/* Filter Bar */}
      <div style={{ display: "flex", gap: "16px", marginBottom: "28px", flexWrap: "wrap" }}>
        <div style={{ flex: 2, display: "flex", alignItems: "center", gap: "10px", backgroundColor: "#ffffff", padding: "10px 16px", borderRadius: "30px", border: "1px solid #cbd5e1" }}>
          <FiSearch style={{ color: "#94a3b8" }} />
          <input
            type="text"
            placeholder="Search provider by name or area..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ width: "100%", border: "none", outline: "none", fontSize: "14px" }}
          />
        </div>

        <select
          value={selectedService}
          onChange={(e) => setSelectedService(e.target.value)}
          style={{ flex: 1, padding: "10px 16px", borderRadius: "30px", border: "1px solid #cbd5e1", fontSize: "14px", backgroundColor: "#ffffff" }}
        >
          <option value="All">All Categories</option>
          <option value="Maid">Maid & Cleaning</option>
          <option value="Chef">Chef & Cooking</option>
          <option value="Driver">Driver</option>
          <option value="Security">Security Guard</option>
        </select>
      </div>

      {/* Provider Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "24px" }}>
        {filteredProviders.map((provider) => (
          <motion.div key={provider.id} className="he-card-hover" style={{ padding: "24px" }}>
            <div style={{ display: "flex", gap: "16px", marginBottom: "16px" }}>
              <img src={provider.avatar} alt={provider.name} style={{ width: "60px", height: "60px", borderRadius: "50%", objectFit: "cover" }} />
              <div>
                <h3 style={{ fontSize: "18px", fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                  {provider.name} <FiCheckCircle style={{ color: "#00796b" }} />
                </h3>
                <span className="he-badge he-badge-primary">{provider.service}</span>
              </div>
            </div>

            <p style={{ fontSize: "14px", color: "#64748b", marginBottom: "16px", height: "42px", overflow: "hidden" }}>{provider.bio}</p>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px", fontSize: "13px", color: "#475569" }}>
              <span><FiStar style={{ color: "#f59e0b", fill: "#f59e0b" }} /> {provider.rating} ({provider.reviewsCount})</span>
              <span><FiMapPin /> {provider.locality}</span>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #e2e8f0", paddingTop: "16px" }}>
              <strong style={{ fontSize: "18px", color: "#00796b" }}>Rs. {provider.hourlyRate} / hr</strong>
              <button className="he-btn he-btn-primary" onClick={() => setBookingModal(provider)}>
                <FiPlusCircle /> Book Now
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Booking Confirmation Modal */}
      {bookingModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <h3 style={{ fontSize: "20px", fontWeight: 700 }}>Confirm Hire Booking</h3>
              <FiX style={{ cursor: "pointer", fontSize: "20px" }} onClick={() => setBookingModal(null)} />
            </div>

            <div style={{ display: "flex", gap: "14px", marginBottom: "20px", backgroundColor: "#f8fafc", padding: "16px", borderRadius: "14px" }}>
              <img src={bookingModal.avatar} alt={bookingModal.name} style={{ width: "50px", height: "50px", borderRadius: "50%" }} />
              <div>
                <h4 style={{ fontWeight: 700 }}>{bookingModal.name}</h4>
                <p style={{ fontSize: "13px", color: "#64748b" }}>{bookingModal.service} • Rs. {bookingModal.hourlyRate}/hr</p>
              </div>
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label style={{ fontSize: "13px", fontWeight: 700, color: "#334155", display: "block", marginBottom: "6px" }}>Select Booking Date</label>
              <input type="date" defaultValue="2026-08-31" className="select-field" style={{ width: "100%" }} />
            </div>

            <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end" }}>
              <button className="he-btn he-btn-outline" onClick={() => setBookingModal(null)}>Cancel</button>
              <button className="he-btn he-btn-primary" onClick={handleConfirmHire}>Confirm & Send Request</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
