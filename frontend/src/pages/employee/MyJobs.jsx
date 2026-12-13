// frontend/src/pages/employee/MyJobs.jsx
import React, { useState } from "react";
import { useToast } from "../../context/ToastContext";
import { FiBriefcase, FiMapPin, FiClock, FiCheckCircle } from "react-icons/fi";
import "../../styles/dashboard.css";

export default function MyJobs() {
  const { showToast } = useToast();

  const jobsList = [
    { id: 101, title: "Full House Deep Clean", employer: "Ahmed Ali", city: "Islamabad", locality: "F-7/2", time: "09:00 AM - 01:00 PM", pay: "Rs. 25,000/mo", status: "Active" },
    { id: 102, title: "Kitchen Plumbing Fix", employer: "Usman Ghani", city: "Rawalpindi", locality: "Bahria Town", time: "02:00 PM - 04:00 PM", pay: "Rs. 3,000", status: "Completed" }
  ];

  return (
    <div className="dashboard-content">
      <div className="dash-card-header">
        <div>
          <h2>My Assigned Service Jobs</h2>
          <p style={{ color: "#64748b", fontSize: "14px" }}>View your active work contracts, schedules, and employer contact details.</p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "24px" }}>
        {jobsList.map((job) => (
          <div key={job.id} className="he-card-hover" style={{ padding: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
              <span className={`he-badge ${job.status === "Active" ? "he-badge-success" : "he-badge-info"}`}>{job.status}</span>
              <strong style={{ color: "#00796b" }}>{job.pay}</strong>
            </div>

            <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "6px" }}>{job.title}</h3>
            <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "14px" }}>Employer: {job.employer}</p>

            <div style={{ fontSize: "13px", color: "#475569", display: "flex", flexDirection: "column", gap: "6px", marginBottom: "20px" }}>
              <span><FiMapPin style={{ color: "#00796b" }} /> {job.locality}, {job.city}</span>
              <span><FiClock style={{ color: "#3b82f6" }} /> {job.time}</span>
            </div>

            <button className="he-btn he-btn-outline" style={{ width: "100%" }} onClick={() => showToast(`Job #${job.id} details loaded.`, "info")}>
              View Contract Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
