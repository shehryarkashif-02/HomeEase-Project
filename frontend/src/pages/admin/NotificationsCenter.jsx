// frontend/src/pages/admin/NotificationsCenter.jsx
// Phase 9C: Broadcast Announcements & Notification History (Socket.IO + DB)
import React, { useState, useEffect, useCallback } from "react";
import { adminApi, extractApiError } from "../../services/adminApi";
import { useToast } from "../../context/ToastContext";
import { DataTable, StatusBadge, FormField, SelectInput, TextInput, TextAreaInput } from "../../components/admin/ui";
import { FiSend, FiRefreshCw } from "react-icons/fi";

export default function NotificationsCenter() {
  const { showToast } = useToast();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sending, setSending] = useState(false);

  const [audience, setAudience] = useState("all");
  const [userId, setUserId] = useState("");
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await adminApi.getNotifications();
      setHistory(res.data || []);
    } catch (err) {
      setError(extractApiError(err, "Unable to fetch notification history."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    setSending(true);
    try {
      const res = await adminApi.sendNotification({
        audience,
        userId: audience === "individual" ? userId : undefined,
        message,
      });
      showToast(res.message || "Notification dispatched", "success");
      setMessage("");
      setUserId("");
      load();
    } catch (err) {
      showToast(extractApiError(err, "Failed to send notification."), "error");
    } finally {
      setSending(false);
    }
  };

  const columns = [
    { key: "id", header: "ID", accessor: "id", render: (n) => <strong>#{n.id}</strong> },
    { key: "recipient_name", header: "Recipient", accessor: "recipient_name", render: (n) => n.recipient_name || `User #${n.user_id}` },
    { key: "recipient_role", header: "Role", accessor: "recipient_role", render: (n) => <StatusBadge status={n.recipient_role || "user"} /> },
    { key: "message", header: "Message", accessor: "message" },
    { key: "is_read", header: "Read State", render: (n) => <StatusBadge status={n.is_read ? "completed" : "pending"} label={n.is_read ? "Read" : "Unread"} /> },
    { key: "created_at", header: "Sent At", sortable: true, accessor: "created_at", render: (n) => (n.created_at ? new Date(n.created_at).toLocaleString() : "—") },
  ];

  return (
    <div>
      <div className="adm-page-header">
        <div>
          <h1 className="adm-page-title">Notifications Center</h1>
          <p className="adm-page-subtitle">Send targeted announcements to individuals, employers, employees, or the entire platform.</p>
        </div>
        <button type="button" className="adm-btn adm-btn-secondary" onClick={load}><FiRefreshCw /> Refresh</button>
      </div>

      {/* Composer Card */}
      <div className="adm-card" style={{ padding: "20px", marginBottom: "20px" }}>
        <h3 style={{ margin: "0 0 14px 0", fontSize: "15px", fontWeight: 700 }}>Compose Announcement</h3>
        <form onSubmit={handleSend} style={{ display: "grid", gap: "12px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px" }}>
            <FormField label="Target Audience">
              <SelectInput
                value={audience}
                onChange={(e) => setAudience(e.target.value)}
                options={[
                  { value: "all", label: "All Platform Users" },
                  { value: "employers", label: "All Employers" },
                  { value: "employees", label: "All Employees" },
                  { value: "individual", label: "Individual User (by ID)" },
                ]}
              />
            </FormField>
            {audience === "individual" && (
              <FormField label="Recipient User ID" required>
                <TextInput type="number" required placeholder="e.g. 2" value={userId} onChange={(e) => setUserId(e.target.value)} />
              </FormField>
            )}
          </div>

          <FormField label="Message" required>
            <TextAreaInput required placeholder="Enter notification message..." value={message} onChange={(e) => setMessage(e.target.value)} />
          </FormField>

          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <button type="submit" className="adm-btn adm-btn-primary" disabled={sending}>
              <FiSend /> {sending ? "Sending..." : "Send Notification"}
            </button>
          </div>
        </form>
      </div>

      <DataTable columns={columns} data={history} loading={loading} error={error} onRetry={load} searchPlaceholder="Search notification history..." />
    </div>
  );
}
