// frontend/src/pages/admin/UsersManagement.jsx
// Phase 4A: Real Backend User Management with Profile Inspection, Edit, Status & Safe Delete
import React, { useState, useEffect, useCallback } from "react";
import { adminApi, extractApiError } from "../../services/adminApi";
import { useToast } from "../../context/ToastContext";
import {
  DataTable,
  StatusBadge,
  ConfirmDialog,
  FormField,
  TextInput,
  SelectInput,
} from "../../components/admin/ui";
import { FiUserPlus, FiEye, FiEdit2, FiCheck, FiSlash, FiTrash2, FiRefreshCw, FiX } from "react-icons/fi";

export default function UsersManagement() {
  const { showToast } = useToast();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [cityFilter, setCityFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const [profileData, setProfileData] = useState(null);
  const [editingUser, setEditingUser] = useState(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [confirmState, setConfirmState] = useState({ open: false });

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    role: "employer",
    city: "Islamabad",
  });

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await adminApi.getUsers({
        search: search || undefined,
        role: roleFilter,
        city: cityFilter,
        status: statusFilter,
        limit: 100,
      });
      setUsers(res.data || []);
    } catch (err) {
      setError(extractApiError(err, "Unable to fetch users from server."));
    } finally {
      setLoading(false);
    }
  }, [search, roleFilter, cityFilter, statusFilter]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleInspect = async (user) => {
    try {
      const res = await adminApi.getUserProfile(user.id);
      setProfileData(res);
    } catch (err) {
      showToast(extractApiError(err, "Failed to load user profile."), "error");
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await adminApi.createUser(form);
      showToast("User account created", "success");
      setCreateOpen(false);
      setForm({ name: "", email: "", password: "", phone: "", role: "employer", city: "Islamabad" });
      loadUsers();
    } catch (err) {
      showToast(extractApiError(err, "Failed to create user."), "error");
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await adminApi.updateUser(editingUser.id, {
        name: editingUser.name,
        email: editingUser.email,
        phone: editingUser.phone,
        city: editingUser.city,
        role: editingUser.role,
      });
      showToast("User updated successfully", "success");
      setEditingUser(null);
      loadUsers();
    } catch (err) {
      showToast(extractApiError(err, "Failed to update user."), "error");
    }
  };

  const handleStatusChange = async (user, nextStatus, reason = "") => {
    try {
      await adminApi.updateUserStatus(user.id, { status: nextStatus, reason });
      showToast(`Account #${user.id} set to ${nextStatus}`, "success");
      setConfirmState({ open: false });
      loadUsers();
    } catch (err) {
      showToast(extractApiError(err, "Failed to update account status."), "error");
    }
  };

  const handleDelete = async (user) => {
    try {
      await adminApi.deleteUser(user.id);
      showToast(`User ${user.name} deleted`, "info");
      setConfirmState({ open: false });
      loadUsers();
    } catch (err) {
      showToast(extractApiError(err, "Failed to delete user."), "error");
    }
  };

  const columns = [
    {
      key: "name",
      header: "User",
      sortable: true,
      accessor: "name",
      render: (u) => (
        <div>
          <strong style={{ display: "block" }}>{u.name}</strong>
          <span style={{ fontSize: "12px", color: "var(--adm-text-muted)" }}>
            #{u.id} • {u.email}
          </span>
        </div>
      ),
    },
    { key: "role", header: "Role", sortable: true, accessor: "role", render: (u) => <StatusBadge status={u.role} /> },
    { key: "phone", header: "Phone", accessor: "phone", render: (u) => u.phone || "—" },
    { key: "city", header: "City", sortable: true, accessor: "city" },
    { key: "cnic", header: "CNIC", accessor: "cnic_verified", render: (u) => <StatusBadge status={u.cnic_verified} /> },
    { key: "status", header: "Status", sortable: true, accessor: "status", render: (u) => <StatusBadge status={u.status} /> },
    {
      key: "created_at",
      header: "Registered",
      sortable: true,
      accessor: "created_at",
      render: (u) => (u.created_at ? new Date(u.created_at).toLocaleDateString() : "—"),
    },
    {
      key: "actions",
      header: "Actions",
      render: (u) => (
        <div style={{ display: "flex", gap: "6px" }}>
          <button type="button" className="adm-btn adm-btn-secondary" style={{ padding: "5px 8px" }} title="Inspect Profile" onClick={() => handleInspect(u)}>
            <FiEye />
          </button>
          <button type="button" className="adm-btn adm-btn-secondary" style={{ padding: "5px 8px" }} title="Edit User" onClick={() => setEditingUser({ ...u })}>
            <FiEdit2 />
          </button>
          {u.status !== "active" ? (
            <button
              type="button"
              className="adm-btn adm-btn-primary"
              style={{ padding: "5px 8px" }}
              title="Activate / Restore"
              onClick={() => handleStatusChange(u, "active")}
            >
              <FiCheck />
            </button>
          ) : (
            <button
              type="button"
              className="adm-btn adm-btn-secondary"
              style={{ padding: "5px 8px", color: "#b45309" }}
              title="Suspend Account"
              onClick={() =>
                setConfirmState({
                  open: true,
                  title: `Suspend ${u.name}?`,
                  description: "Suspended users cannot log in until restored by an administrator.",
                  confirmLabel: "Suspend Account",
                  variant: "danger",
                  requireReason: true,
                  reasonLabel: "Suspension Reason",
                  onConfirm: (reason) => handleStatusChange(u, "suspended", reason),
                })
              }
            >
              <FiSlash />
            </button>
          )}
          <button
            type="button"
            className="adm-btn adm-btn-danger"
            style={{ padding: "5px 8px" }}
            title="Delete Account"
            onClick={() =>
              setConfirmState({
                open: true,
                title: `Delete ${u.name}?`,
                description: "This permanently removes the account and associated records. This action is audited.",
                confirmLabel: "Delete Permanently",
                variant: "danger",
                onConfirm: () => handleDelete(u),
              })
            }
          >
            <FiTrash2 />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="adm-page-header">
        <div>
          <h1 className="adm-page-title">User Management</h1>
          <p className="adm-page-subtitle">Manage all registered accounts, roles, statuses, and audit profiles.</p>
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          <button type="button" className="adm-btn adm-btn-secondary" onClick={loadUsers}>
            <FiRefreshCw /> Refresh
          </button>
          <button type="button" className="adm-btn adm-btn-primary" onClick={() => setCreateOpen(true)}>
            <FiUserPlus /> Add User
          </button>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={users}
        loading={loading}
        error={error}
        onRetry={loadUsers}
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search name, email, or phone..."
        filterSlot={
          <>
            <SelectInput
              style={{ width: "135px" }}
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              options={[
                { value: "all", label: "All Roles" },
                { value: "employer", label: "Employer" },
                { value: "employee", label: "Employee" },
                { value: "admin", label: "Admin" },
              ]}
            />
            <SelectInput
              style={{ width: "145px" }}
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
              options={[
                { value: "all", label: "All Cities" },
                { value: "Islamabad", label: "Islamabad" },
                { value: "Rawalpindi", label: "Rawalpindi" },
              ]}
            />
            <SelectInput
              style={{ width: "145px" }}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              options={[
                { value: "all", label: "All Statuses" },
                { value: "active", label: "Active" },
                { value: "inactive", label: "Inactive" },
                { value: "suspended", label: "Suspended" },
              ]}
            />
          </>
        }
      />

      {/* Profile Inspection Modal */}
      {profileData && (
        <div className="modal-overlay" onClick={() => setProfileData(null)}>
          <div className="modal-content" style={{ maxWidth: "600px" }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
              <h3 style={{ margin: 0 }}>{profileData.user.name} (#{profileData.user.id})</h3>
              <button type="button" className="adm-icon-btn" onClick={() => setProfileData(null)}><FiX /></button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", fontSize: "13px", marginBottom: "16px" }}>
              <div><strong>Email:</strong> {profileData.user.email}</div>
              <div><strong>Phone:</strong> {profileData.user.phone || "—"}</div>
              <div><strong>Role:</strong> <StatusBadge status={profileData.user.role} /></div>
              <div><strong>City:</strong> {profileData.user.city}</div>
              <div><strong>Status:</strong> <StatusBadge status={profileData.user.status} /></div>
              <div><strong>CNIC:</strong> <StatusBadge status={profileData.user.cnic_verified} /></div>
            </div>
            <div style={{ fontSize: "13px", color: "var(--adm-text-muted)" }}>
              <strong>Bookings:</strong> {profileData.bookings?.length || 0} •{" "}
              <strong>Payments:</strong> {profileData.payments?.length || 0} •{" "}
              <strong>Documents:</strong> {profileData.documents?.length || 0}
            </div>
          </div>
        </div>
      )}

      {/* Create User Modal */}
      {createOpen && (
        <div className="modal-overlay" onClick={() => setCreateOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ margin: "0 0 16px 0" }}>Create New User</h3>
            <form onSubmit={handleCreate} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <FormField label="Full Name" required>
                <TextInput required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </FormField>
              <FormField label="Email" required>
                <TextInput type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </FormField>
              <FormField label="Temporary Password" required>
                <TextInput type="password" required minLength={6} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
              </FormField>
              <FormField label="Phone">
                <TextInput value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </FormField>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                <FormField label="Role">
                  <SelectInput value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} options={["employer", "employee", "admin"]} />
                </FormField>
                <FormField label="City">
                  <SelectInput value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} options={["Islamabad", "Rawalpindi"]} />
                </FormField>
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px", marginTop: "8px" }}>
                <button type="button" className="adm-btn adm-btn-secondary" onClick={() => setCreateOpen(false)}>Cancel</button>
                <button type="submit" className="adm-btn adm-btn-primary">Create User</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit User Modal */}
      {editingUser && (
        <div className="modal-overlay" onClick={() => setEditingUser(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ margin: "0 0 16px 0" }}>Edit User #{editingUser.id}</h3>
            <form onSubmit={handleUpdate} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <FormField label="Full Name" required>
                <TextInput required value={editingUser.name} onChange={(e) => setEditingUser({ ...editingUser, name: e.target.value })} />
              </FormField>
              <FormField label="Email" required>
                <TextInput type="email" required value={editingUser.email} onChange={(e) => setEditingUser({ ...editingUser, email: e.target.value })} />
              </FormField>
              <FormField label="Phone">
                <TextInput value={editingUser.phone || ""} onChange={(e) => setEditingUser({ ...editingUser, phone: e.target.value })} />
              </FormField>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                <FormField label="Role">
                  <SelectInput value={editingUser.role} onChange={(e) => setEditingUser({ ...editingUser, role: e.target.value })} options={["employer", "employee", "admin"]} />
                </FormField>
                <FormField label="City">
                  <SelectInput value={editingUser.city} onChange={(e) => setEditingUser({ ...editingUser, city: e.target.value })} options={["Islamabad", "Rawalpindi"]} />
                </FormField>
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px", marginTop: "8px" }}>
                <button type="button" className="adm-btn adm-btn-secondary" onClick={() => setEditingUser(null)}>Cancel</button>
                <button type="submit" className="adm-btn adm-btn-primary">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        {...confirmState}
        onCancel={() => setConfirmState({ open: false })}
      />
    </div>
  );
}
