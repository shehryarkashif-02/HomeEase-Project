// frontend/src/pages/admin/ReviewsManagement.jsx
// Phase 9A: Reviews & Feedback Moderation
import React, { useState, useEffect, useCallback } from "react";
import { adminApi, extractApiError } from "../../services/adminApi";
import { useToast } from "../../context/ToastContext";
import { DataTable, SelectInput, ConfirmDialog } from "../../components/admin/ui";
import { FiStar, FiTrash2, FiRefreshCw } from "react-icons/fi";

export default function ReviewsManagement() {
  const { showToast } = useToast();
  const [reviews, setReviews] = useState([]);
  const [ratingFilter, setRatingFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await adminApi.getReviews({ rating: ratingFilter });
      setReviews(res.data || []);
    } catch (err) {
      setError(extractApiError(err, "Unable to fetch reviews."));
    } finally {
      setLoading(false);
    }
  }, [ratingFilter]);

  useEffect(() => {
    load();
  }, [load]);

  const handleDelete = async () => {
    try {
      await adminApi.deleteReview(deleteTarget.id);
      showToast(`Review #${deleteTarget.id} removed`, "info");
      setDeleteTarget(null);
      load();
    } catch (err) {
      showToast(extractApiError(err, "Failed to remove review."), "error");
    }
  };

  const columns = [
    { key: "id", header: "ID", accessor: "id", render: (r) => <strong>#{r.id}</strong> },
    { key: "employer_name", header: "Employer", accessor: "employer_name" },
    { key: "employee_name", header: "Employee", accessor: "employee_name" },
    { key: "service_name", header: "Service", accessor: "service_name", render: (r) => r.service_name || "—" },
    {
      key: "rating",
      header: "Rating",
      sortable: true,
      accessor: "rating",
      render: (r) => (
        <span style={{ display: "inline-flex", alignItems: "center", gap: "4px", fontWeight: 700 }}>
          <FiStar style={{ color: "#f59e0b" }} /> {r.rating} / 5
        </span>
      ),
    },
    { key: "comments", header: "Feedback", accessor: "comments" },
    {
      key: "actions",
      header: "Moderation",
      render: (r) => (
        <button type="button" className="adm-btn adm-btn-danger" style={{ padding: "5px 9px", fontSize: "12px" }} onClick={() => setDeleteTarget(r)}>
          <FiTrash2 /> Remove
        </button>
      ),
    },
  ];

  return (
    <div>
      <div className="adm-page-header">
        <div>
          <h1 className="adm-page-title">Reviews &amp; Feedback</h1>
          <p className="adm-page-subtitle">Monitor customer ratings, inspect booking feedback, and moderate inappropriate reviews.</p>
        </div>
        <button type="button" className="adm-btn adm-btn-secondary" onClick={load}><FiRefreshCw /> Refresh</button>
      </div>

      <DataTable
        columns={columns}
        data={reviews}
        loading={loading}
        error={error}
        onRetry={load}
        searchPlaceholder="Search employer, employee, or comments..."
        filterSlot={
          <SelectInput
            style={{ width: "145px" }}
            value={ratingFilter}
            onChange={(e) => setRatingFilter(e.target.value)}
            options={[
              { value: "all", label: "All Ratings" },
              { value: "5", label: "5 Stars" },
              { value: "4", label: "4 Stars" },
              { value: "3", label: "3 Stars" },
              { value: "2", label: "2 Stars" },
              { value: "1", label: "1 Star" },
            ]}
          />
        }
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={`Remove Review #${deleteTarget?.id || ""}?`}
        description="The removal will be recorded in the admin audit log."
        confirmLabel="Remove Review"
        variant="danger"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
