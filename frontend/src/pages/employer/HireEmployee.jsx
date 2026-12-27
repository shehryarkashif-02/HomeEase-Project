// frontend/src/pages/employer/HireEmployee.jsx
// Live PostgreSQL Hiring Flow (Creates Job, Booking, Contract & Pending Invoice)
import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { portalApi } from "../../services/portalApi";
import { extractApiError } from "../../services/adminApi";
import { useToast } from "../../context/ToastContext";
import { StatusBadge, LoadingState, EmptyState, ErrorState, FormField, SelectInput, TextInput, TextAreaInput } from "../../components/admin/ui";
import { FiSearch, FiMapPin, FiStar, FiCheckCircle, FiPlusCircle, FiX, FiRefreshCw } from "react-icons/fi";
import "../../styles/dashboard.css";
import "../../styles/admin.css";

export default function HireEmployee() {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [providers, setProviders] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");
  const [city, setCity] = useState("All");
  const [bookingModal, setBookingModal] = useState(null);
  const [hireForm, setHireForm] = useState({ serviceId: "", salary: "25000", description: "" });
  const [submitting, setSubmitting] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await portalApi.getProviders({ search: search || undefined, city });
      setProviders(res.data || []);
      setServices(res.services || []);
    } catch (err) {
      setError(extractApiError(err, "Unable to fetch available service staff."));
    } finally {
      setLoading(false);
    }
  }, [search, city]);

  useEffect(() => {
    load();
  }, [load]);

  const openHireModal = (provider) => {
    const defaultSvc = services[0];
    setBookingModal(provider);
    setHireForm({
      serviceId: defaultSvc ? String(defaultSvc.id) : "",
      salary: String(defaultSvc?.monthly_rate || 25000),
      description: `Monthly household service with ${provider.name}`,
    });
  };

  const handleConfirmHire = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await portalApi.hireEmployee({
        employeeId: bookingModal.id,
        serviceId: hireForm.serviceId ? Number(hireForm.serviceId) : undefined,
        city: bookingModal.city,
        salary: Number(hireForm.salary),
        description: hireForm.description,
      });
      showToast(res.message || "Hire confirmed!", "success");
      setBookingModal(null);
      navigate("/employer/bookings");
    } catch (err) {
      showToast(extractApiError(err, "Failed to submit booking."), "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="dashboard-content">
      <div className="adm-page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1 className="adm-page-title">Hire Verified Domestic Staff</h1>
          <p className="adm-page-subtitle">Browse registered employees in PostgreSQL and create confirmed bookings &amp; contracts.</p>
        </div>
        <button type="button" className="adm-btn adm-btn-secondary" onClick={load}><FiRefreshCw /> Refresh</button>
      </div>

      {/* Filter Bar */}
      <div className="adm-card" style={{ padding: "14px 16px", display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
        <div className="adm-search-box" style={{ flex: 2, minWidth: "240px" }}>
          <FiSearch />
          <input
            type="text"
            placeholder="Search staff by name, bio, or city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <SelectInput
          style={{ width: "160px" }}
          value={city}
          onChange={(e) => setCity(e.target.value)}
          options={["All", "Islamabad", "Rawalpindi"]}
        />
      </div>

      {loading ? (
        <div className="adm-card"><LoadingState message="Loading available domestic staff..." /></div>
      ) : error ? (
        <div className="adm-card"><ErrorState message={error} onRetry={load} /></div>
      ) : providers.length === 0 ? (
        <div className="adm-card">
          <EmptyState
            title="No registered employees found"
            description="Once employees sign up on HomeEase, they will appear here ready for booking."
          />
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(310px, 1fr))", gap: "18px" }}>
          {providers.map((p) => (
            <div key={p.id} className="adm-card" style={{ padding: "22px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px" }}>
                <div>
                  <strong style={{ fontSize: "16px", display: "flex", alignItems: "center", gap: "6px" }}>
                    {p.name}
                    {p.cnic_verified === "verified" && <FiCheckCircle style={{ color: "#00796b" }} />}
                  </strong>
                  <span style={{ fontSize: "12.5px", color: "#64748b" }}>{p.service}</span>
                </div>
                <StatusBadge status={p.cnic_verified} />
              </div>

              <p style={{ fontSize: "13.5px", color: "#475569", margin: 0, flex: 1 }}>
                {p.bio || "Verified HomeEase household service provider."}
              </p>

              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12.5px", color: "#64748b" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                  <FiStar style={{ color: "#f59e0b" }} /> {p.rating} ({p.reviews_count})
                </span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                  <FiMapPin /> {p.city}
                </span>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "12px", borderTop: "1px solid #e2e8f0" }}>
                <strong style={{ fontSize: "16px", color: "#00796b" }}>Rs. {Number(p.hourly_rate || 1500).toLocaleString()} / hr</strong>
                <button type="button" className="adm-btn adm-btn-primary" onClick={() => openHireModal(p)}>
                  <FiPlusCircle /> Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {bookingModal && (
        <div className="modal-overlay" onClick={() => setBookingModal(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
              <h3 style={{ margin: 0 }}>Confirm Hire: {bookingModal.name}</h3>
              <button type="button" className="adm-icon-btn" onClick={() => setBookingModal(null)}><FiX /></button>
            </div>
            <form onSubmit={handleConfirmHire} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {services.length > 0 && (
                <FormField label="Select Service">
                  <SelectInput
                    value={hireForm.serviceId}
                    onChange={(e) => {
                      const picked = services.find((s) => String(s.id) === e.target.value);
                      setHireForm({
                        ...hireForm,
                        serviceId: e.target.value,
                        salary: picked?.monthly_rate ? String(picked.monthly_rate) : hireForm.salary,
                      });
                    }}
                    options={services.map((s) => ({ value: String(s.id), label: s.name }))}
                  />
                </FormField>
              )}
              <FormField label="Agreed Monthly Salary (Rs.)" required>
                <TextInput type="number" required value={hireForm.salary} onChange={(e) => setHireForm({ ...hireForm, salary: e.target.value })} />
              </FormField>
              <FormField label="Job Requirements / Notes">
                <TextAreaInput value={hireForm.description} onChange={(e) => setHireForm({ ...hireForm, description: e.target.value })} />
              </FormField>
              <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px", marginTop: "6px" }}>
                <button type="button" className="adm-btn adm-btn-secondary" onClick={() => setBookingModal(null)}>Cancel</button>
                <button type="submit" className="adm-btn adm-btn-primary" disabled={submitting}>
                  {submitting ? "Booking..." : "Confirm & Create Contract"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
