// frontend/src/pages/admin/BookingsManagement.jsx
// Phase 5B: Jobs, Bookings & Waiting List Control
import React, { useState, useEffect, useCallback } from "react";
import { adminApi, extractApiError } from "../../services/adminApi";
import { useToast } from "../../context/ToastContext";
import { DataTable, StatusBadge, SelectInput } from "../../components/admin/ui";
import { FiRefreshCw } from "react-icons/fi";

export default function BookingsManagement() {
  const { showToast } = useToast();
  const [view, setView] = useState("bookings");
  const [bookings, setBookings] = useState([]);
  const [waitingList, setWaitingList] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await adminApi.getBookings({ status: statusFilter });
      setBookings(res.data || []);
      setWaitingList(res.waitingList || []);
    } catch (err) {
      setError(extractApiError(err, "Unable to fetch bookings and waiting list."));
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    load();
  }, [load]);

  const handleStatusChange = async (id, nextStatus) => {
    try {
      await adminApi.updateBookingStatus(id, nextStatus);
      showToast(`Booking #${id} updated to ${nextStatus}`, "success");
      load();
    } catch (err) {
      showToast(extractApiError(err, "Failed to update booking status."), "error");
    }
  };

  const bookingColumns = [
    { key: "id", header: "ID", sortable: true, accessor: "id", render: (b) => <strong>#{b.id}</strong> },
    { key: "service_name", header: "Service", sortable: true, accessor: "service_name" },
    { key: "employer_name", header: "Employer", sortable: true, accessor: "employer_name" },
    { key: "employee_name", header: "Employee", sortable: true, accessor: "employee_name" },
    { key: "city", header: "City", sortable: true, accessor: "city" },
    { key: "status", header: "Status", accessor: "status", render: (b) => <StatusBadge status={b.status} /> },
    {
      key: "created_at",
      header: "Created",
      sortable: true,
      accessor: "created_at",
      render: (b) => (b.created_at ? new Date(b.created_at).toLocaleString() : "—"),
    },
    {
      key: "action",
      header: "Update Status",
      render: (b) => (
        <SelectInput
          style={{ width: "130px", padding: "5px 8px", fontSize: "12px" }}
          value={b.status}
          onChange={(e) => handleStatusChange(b.id, e.target.value)}
          options={["pending", "confirmed", "completed", "cancelled"]}
        />
      ),
    },
  ];

  const waitingColumns = [
    { key: "id", header: "ID", accessor: "id", render: (w) => <strong>#{w.id}</strong> },
    { key: "user_name", header: "User", accessor: "user_name" },
    { key: "role", header: "Role", accessor: "role", render: (w) => <StatusBadge status={w.role} /> },
    { key: "service_name", header: "Requested Service", accessor: "service_name" },
    { key: "city", header: "City", accessor: "city" },
    { key: "created_at", header: "Queued At", accessor: "created_at", render: (w) => (w.created_at ? new Date(w.created_at).toLocaleString() : "—") },
  ];

  return (
    <div>
      <div className="adm-page-header">
        <div>
          <h1 className="adm-page-title">Jobs &amp; Booking Management</h1>
          <p className="adm-page-subtitle">Monitor confirmed bookings, manage status transitions, and resolve unmatched waiting-list requests.</p>
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          <button type="button" className={`adm-btn ${view === "bookings" ? "adm-btn-primary" : "adm-btn-secondary"}`} onClick={() => setView("bookings")}>
            Bookings ({bookings.length})
          </button>
          <button type="button" className={`adm-btn ${view === "waiting" ? "adm-btn-primary" : "adm-btn-secondary"}`} onClick={() => setView("waiting")}>
            Waiting List ({waitingList.length})
          </button>
          <button type="button" className="adm-btn adm-btn-secondary" onClick={load}><FiRefreshCw /></button>
        </div>
      </div>

      {view === "bookings" ? (
        <DataTable
          columns={bookingColumns}
          data={bookings}
          loading={loading}
          error={error}
          onRetry={load}
          searchPlaceholder="Search bookings..."
          filterSlot={
            <SelectInput
              style={{ width: "150px" }}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              options={[
                { value: "all", label: "All Statuses" },
                { value: "pending", label: "Pending" },
                { value: "confirmed", label: "Confirmed" },
                { value: "completed", label: "Completed" },
                { value: "cancelled", label: "Cancelled" },
              ]}
            />
          }
        />
      ) : (
        <DataTable columns={waitingColumns} data={waitingList} loading={loading} error={error} onRetry={load} searchPlaceholder="Search waiting list..." />
      )}
    </div>
  );
}
