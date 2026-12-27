// frontend/src/pages/admin/AdminAccounts.jsx
// Phase 10B: Admin Accounts & Granular RBAC Permission Matrix
import React, { useState, useEffect, useCallback } from "react";
import { adminApi, extractApiError } from "../../services/adminApi";
import { useToast } from "../../context/ToastContext";
import { DataTable, StatusBadge, SelectInput } from "../../components/admin/ui";
import { FiRefreshCw, FiShield } from "react-icons/fi";

const ROLE_OPTIONS = [
  { value: "super_admin", label: "Super Admin" },
  { value: "operations_admin", label: "Operations Admin" },
  { value: "verification_admin", label: "Verification Admin" },
  { value: "finance_admin", label: "Finance Admin" },
  { value: "support_admin", label: "Support Admin" },
];

export default function AdminAccounts() {
  const { showToast } = useToast();
  const [admins, setAdmins] = useState([]);
  const [matrix, setMatrix] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await adminApi.getAdmins();
      setAdmins(res.data || []);
      setMatrix(res.permissionsMatrix || {});
    } catch (err) {
      setError(extractApiError(err, "Unable to fetch admin accounts."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleRoleChange = async (id, nextRole) => {
    try {
      await adminApi.updateAdminRole(id, nextRole);
      showToast(`Admin #${id} assigned to ${nextRole.replace(/_/g, " ")}`, "success");
      load();
    } catch (err) {
      showToast(extractApiError(err, "Failed to update admin role."), "error");
    }
  };

  const columns = [
    { key: "name", header: "Administrator", sortable: true, accessor: "name", render: (a) => <strong>{a.name}</strong> },
    { key: "email", header: "Email", accessor: "email" },
    { key: "admin_role", header: "RBAC Role", accessor: "admin_role", render: (a) => <StatusBadge status={a.admin_role} variant="accent" /> },
    { key: "status", header: "Status", accessor: "status", render: (a) => <StatusBadge status={a.status} /> },
    {
      key: "assign",
      header: "Change Role",
      render: (a) => (
        <SelectInput
          style={{ width: "175px", padding: "5px 8px", fontSize: "12px" }}
          value={a.admin_role || "super_admin"}
          onChange={(e) => handleRoleChange(a.id, e.target.value)}
          options={ROLE_OPTIONS}
        />
      ),
    },
  ];

  return (
    <div>
      <div className="adm-page-header">
        <div>
          <h1 className="adm-page-title">Admin Accounts &amp; Permissions</h1>
          <p className="adm-page-subtitle">Manage administrator roles and enforce granular backend RBAC permissions.</p>
        </div>
        <button type="button" className="adm-btn adm-btn-secondary" onClick={load}><FiRefreshCw /> Refresh</button>
      </div>

      <DataTable columns={columns} data={admins} loading={loading} error={error} onRetry={load} searchPlaceholder="Search administrators..." />

      {Object.keys(matrix).length > 0 && (
        <div className="adm-card" style={{ padding: "20px", marginTop: "20px" }}>
          <h3 style={{ margin: "0 0 14px 0", fontSize: "15px", fontWeight: 700, display: "flex", alignItems: "center", gap: "8px" }}>
            <FiShield style={{ color: "var(--adm-accent)" }} /> Active RBAC Permission Matrix
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "14px" }}>
            {Object.entries(matrix).map(([roleKey, perms]) => (
              <div key={roleKey} style={{ padding: "14px", borderRadius: "10px", background: "var(--adm-surface-subtle)", border: "1px solid var(--adm-border)" }}>
                <strong style={{ display: "block", textTransform: "capitalize", marginBottom: "8px", fontSize: "13.5px" }}>
                  {roleKey.replace(/_/g, " ")}
                </strong>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                  {perms.map((p) => (
                    <span key={p} className="adm-badge adm-badge-neutral" style={{ fontSize: "10.5px" }}>
                      {p === "*" ? "Full Access (*)" : p}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
