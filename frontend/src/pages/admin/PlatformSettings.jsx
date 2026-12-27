// frontend/src/pages/admin/PlatformSettings.jsx
// Phase 11: Non-Sensitive Platform Configuration (Zero Secrets Exposed)
import React, { useState, useEffect, useCallback } from "react";
import { adminApi, extractApiError } from "../../services/adminApi";
import { useToast } from "../../context/ToastContext";
import { FormField, TextInput, SelectInput, LoadingState, ErrorState } from "../../components/admin/ui";
import { FiSave, FiRefreshCw } from "react-icons/fi";

export default function PlatformSettings() {
  const { showToast } = useToast();
  const [values, setValues] = useState({
    platform_name: "HomeEase",
    support_email: "support@homeease.pk",
    support_phone: "0301-5294310",
    platform_fee_percent: "5.0",
    employer_fee_percent: "2.5",
    employee_fee_percent: "2.5",
    payroll_day_of_month: "1",
    require_cnic_before_booking: "true",
    free_replacement_window_days: "14",
    email_notifications_enabled: "true",
    socket_notifications_enabled: "true",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await adminApi.getSettings();
      const map = {};
      (res.data || []).forEach((row) => {
        map[row.setting_key] = row.setting_value;
      });
      if (Object.keys(map).length) {
        setValues((prev) => ({ ...prev, ...map }));
      }
    } catch (err) {
      setError(extractApiError(err, "Unable to fetch platform settings from database."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminApi.updateSettings(values);
      showToast("Platform settings saved and audited", "success");
    } catch (err) {
      showToast(extractApiError(err, "Failed to save settings."), "error");
    } finally {
      setSaving(false);
    }
  };

  const setField = (key) => (e) => setValues((prev) => ({ ...prev, [key]: e.target.value }));

  return (
    <div>
      <div className="adm-page-header">
        <div>
          <h1 className="adm-page-title">Platform Settings</h1>
          <p className="adm-page-subtitle">Configure platform details, business rules, payroll schedules, and notification preferences.</p>
        </div>
        <button type="button" className="adm-btn adm-btn-secondary" onClick={load}><FiRefreshCw /> Reload</button>
      </div>

      {loading ? (
        <div className="adm-card"><LoadingState message="Loading platform settings..." /></div>
      ) : error ? (
        <div className="adm-card"><ErrorState message={error} onRetry={load} /></div>
      ) : (
        <form onSubmit={handleSave} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div className="adm-card" style={{ padding: "22px" }}>
            <h3 style={{ margin: "0 0 14px 0", fontSize: "15px", fontWeight: 700 }}>General Platform Information</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "14px" }}>
              <FormField label="Platform Name"><TextInput value={values.platform_name} onChange={setField("platform_name")} /></FormField>
              <FormField label="Support Email"><TextInput type="email" value={values.support_email} onChange={setField("support_email")} /></FormField>
              <FormField label="Support Phone"><TextInput value={values.support_phone} onChange={setField("support_phone")} /></FormField>
            </div>
          </div>

          <div className="adm-card" style={{ padding: "22px" }}>
            <h3 style={{ margin: "0 0 14px 0", fontSize: "15px", fontWeight: 700 }}>Payroll &amp; Platform Fee Rules</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "14px" }}>
              <FormField label="Total Platform Fee (%)"><TextInput type="number" step="0.1" value={values.platform_fee_percent} onChange={setField("platform_fee_percent")} /></FormField>
              <FormField label="Employer Fee Share (%)"><TextInput type="number" step="0.1" value={values.employer_fee_percent} onChange={setField("employer_fee_percent")} /></FormField>
              <FormField label="Employee Fee Share (%)"><TextInput type="number" step="0.1" value={values.employee_fee_percent} onChange={setField("employee_fee_percent")} /></FormField>
              <FormField label="Monthly Payroll Day"><TextInput type="number" min="1" max="28" value={values.payroll_day_of_month} onChange={setField("payroll_day_of_month")} /></FormField>
            </div>
          </div>

          <div className="adm-card" style={{ padding: "22px" }}>
            <h3 style={{ margin: "0 0 14px 0", fontSize: "15px", fontWeight: 700 }}>Verification, Business Rules &amp; Notifications</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "14px" }}>
              <FormField label="Require CNIC Before Booking">
                <SelectInput value={values.require_cnic_before_booking} onChange={setField("require_cnic_before_booking")} options={[{ value: "true", label: "Enabled" }, { value: "false", label: "Disabled" }]} />
              </FormField>
              <FormField label="Free Replacement Window (Days)">
                <TextInput type="number" value={values.free_replacement_window_days} onChange={setField("free_replacement_window_days")} />
              </FormField>
              <FormField label="Socket.IO Real-Time Alerts">
                <SelectInput value={values.socket_notifications_enabled} onChange={setField("socket_notifications_enabled")} options={[{ value: "true", label: "Enabled" }, { value: "false", label: "Disabled" }]} />
              </FormField>
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <button type="submit" className="adm-btn adm-btn-primary" disabled={saving}>
              <FiSave /> {saving ? "Saving..." : "Save Platform Settings"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
