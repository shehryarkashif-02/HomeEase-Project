// frontend/src/pages/employer/EmployerProfile.jsx
import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { FiUser, FiMail, FiPhone, FiMapPin, FiSave, FiShield } from "react-icons/fi";
import "../../styles/dashboard.css";

export default function EmployerProfile() {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    name: user?.name || "Ahmed Ali",
    email: user?.email || "ahmed@example.com",
    phone: "03001234567",
    city: user?.city || "Islamabad",
    locality: "F-7/2, Islamabad",
    bio: "Household employer looking for reliable full-time maids and weekend chefs."
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    showToast("Profile details updated successfully!", "success");
  };

  return (
    <div className="dashboard-content">
      <div className="dash-card-header">
        <div>
          <h2>Account Profile & Settings</h2>
          <p style={{ color: "#64748b", fontSize: "14px" }}>Update your contact information, address, and notification preferences.</p>
        </div>
      </div>

      <div className="dash-card" style={{ maxWidth: "700px" }}>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div className="auth-input-group">
            <label>Full Name</label>
            <div className="input-with-icon">
              <FiUser className="field-icon" />
              <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            </div>
          </div>

          <div className="auth-input-group">
            <label>Email Address</label>
            <div className="input-with-icon">
              <FiMail className="field-icon" />
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div className="auth-input-group">
              <label>Phone Number</label>
              <div className="input-with-icon">
                <FiPhone className="field-icon" />
                <input type="text" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
              </div>
            </div>

            <div className="auth-input-group">
              <label>City</label>
              <div className="input-with-icon">
                <FiMapPin className="field-icon" />
                <select value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="select-field">
                  <option value="Islamabad">Islamabad</option>
                  <option value="Rawalpindi">Rawalpindi</option>
                </select>
              </div>
            </div>
          </div>

          <div className="auth-input-group">
            <label>Detailed Address / Locality</label>
            <input type="text" value={form.locality} onChange={(e) => setForm({ ...form, locality: e.target.value })} className="select-field" />
          </div>

          <div className="auth-input-group">
            <label>Account Bio / Notes</label>
            <textarea rows="3" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} className="select-field" />
          </div>

          <button type="submit" className="he-btn he-btn-primary" style={{ marginTop: "10px", alignSelf: "flex-start" }}>
            <FiSave /> Save Profile Changes
          </button>
        </form>
      </div>
    </div>
  );
}
