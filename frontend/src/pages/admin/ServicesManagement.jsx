// frontend/src/pages/admin/ServicesManagement.jsx
// Phase 5A: Services CRUD, Categories, Pricing, Active Toggle & Popularity
import React, { useState, useEffect, useCallback } from "react";
import { adminApi, extractApiError } from "../../services/adminApi";
import { useToast } from "../../context/ToastContext";
import { DataTable, StatusBadge, FormField, TextInput, TextAreaInput } from "../../components/admin/ui";
import { FiPlus, FiEdit2, FiPower, FiRefreshCw } from "react-icons/fi";

export default function ServicesManagement() {
  const { showToast } = useToast();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", category: "Housekeeping", hourly_rate: "", monthly_rate: "", description: "" });

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await adminApi.getServices();
      setServices(res.data || []);
    } catch (err) {
      setError(extractApiError(err, "Unable to fetch services."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const openCreate = () => {
    setEditing(null);
    setForm({ name: "", category: "Housekeeping", hourly_rate: "", monthly_rate: "", description: "" });
    setModalOpen(true);
  };

  const openEdit = (svc) => {
    setEditing(svc);
    setForm({
      name: svc.name || "",
      category: svc.category || "General",
      hourly_rate: svc.hourly_rate || "",
      monthly_rate: svc.monthly_rate || "",
      description: svc.description || "",
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await adminApi.updateService(editing.id, form);
        showToast("Service updated", "success");
      } else {
        await adminApi.createService(form);
        showToast("Service created", "success");
      }
      setModalOpen(false);
      load();
    } catch (err) {
      showToast(extractApiError(err, "Failed to save service."), "error");
    }
  };

  const handleToggleActive = async (svc) => {
    try {
      const next = svc.is_active ? 0 : 1;
      await adminApi.updateService(svc.id, { is_active: next });
      showToast(`Service ${next ? "activated" : "deactivated"}`, "info");
      load();
    } catch (err) {
      showToast(extractApiError(err, "Failed to update service availability."), "error");
    }
  };

  const columns = [
    { key: "name", header: "Service", sortable: true, accessor: "name", render: (s) => <strong>{s.name}</strong> },
    { key: "category", header: "Category", sortable: true, accessor: "category" },
    { key: "hourly_rate", header: "Hourly Rate", sortable: true, accessor: "hourly_rate", render: (s) => `Rs. ${Number(s.hourly_rate || 0).toLocaleString()}` },
    { key: "monthly_rate", header: "Monthly Rate", sortable: true, accessor: "monthly_rate", render: (s) => `Rs. ${Number(s.monthly_rate || 0).toLocaleString()}` },
    { key: "bookings_count", header: "Bookings", sortable: true, accessor: "bookings_count" },
    { key: "is_active", header: "Status", render: (s) => <StatusBadge status={s.is_active ? "active" : "inactive"} /> },
    {
      key: "actions",
      header: "Actions",
      render: (s) => (
        <div style={{ display: "flex", gap: "6px" }}>
          <button type="button" className="adm-btn adm-btn-secondary" style={{ padding: "5px 8px" }} onClick={() => openEdit(s)}>
            <FiEdit2 />
          </button>
          <button type="button" className="adm-btn adm-btn-secondary" style={{ padding: "5px 8px" }} title="Toggle Active" onClick={() => handleToggleActive(s)}>
            <FiPower />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="adm-page-header">
        <div>
          <h1 className="adm-page-title">Services Management</h1>
          <p className="adm-page-subtitle">Manage platform services, categories, pricing, availability, and booking popularity.</p>
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          <button type="button" className="adm-btn adm-btn-secondary" onClick={load}><FiRefreshCw /> Refresh</button>
          <button type="button" className="adm-btn adm-btn-primary" onClick={openCreate}><FiPlus /> New Service</button>
        </div>
      </div>

      <DataTable columns={columns} data={services} loading={loading} error={error} onRetry={load} searchPlaceholder="Search services..." />

      {modalOpen && (
        <div className="modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ margin: "0 0 16px 0" }}>{editing ? `Edit ${editing.name}` : "Create Service"}</h3>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <FormField label="Service Name" required>
                <TextInput required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </FormField>
              <FormField label="Category">
                <TextInput value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
              </FormField>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                <FormField label="Hourly Rate (Rs.)">
                  <TextInput type="number" value={form.hourly_rate} onChange={(e) => setForm({ ...form, hourly_rate: e.target.value })} />
                </FormField>
                <FormField label="Monthly Rate (Rs.)">
                  <TextInput type="number" value={form.monthly_rate} onChange={(e) => setForm({ ...form, monthly_rate: e.target.value })} />
                </FormField>
              </div>
              <FormField label="Description">
                <TextAreaInput value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </FormField>
              <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px", marginTop: "8px" }}>
                <button type="button" className="adm-btn adm-btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button>
                <button type="submit" className="adm-btn adm-btn-primary">Save Service</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
