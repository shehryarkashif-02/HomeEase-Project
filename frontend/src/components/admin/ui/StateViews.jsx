// frontend/src/components/admin/ui/StateViews.jsx
import React from "react";
import { FiAlertTriangle, FiInbox, FiRefreshCw } from "react-icons/fi";

export function LoadingState({ message = "Loading records..." }) {
  return (
    <div className="adm-state-box" role="status" aria-live="polite">
      <div
        className="skeleton-box"
        style={{ width: "44px", height: "44px", borderRadius: "10px" }}
      />
      <p className="adm-state-desc">{message}</p>
    </div>
  );
}

export function EmptyState({
  title = "No records found",
  description = "Try adjusting your search or filters.",
  actionLabel,
  onAction,
}) {
  return (
    <div className="adm-state-box">
      <div className="adm-state-icon">
        <FiInbox />
      </div>
      <h4 className="adm-state-title">{title}</h4>
      <p className="adm-state-desc">{description}</p>
      {actionLabel && onAction && (
        <button type="button" className="adm-btn adm-btn-secondary" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export function ErrorState({
  title = "Unable to load data",
  message = "An error occurred while communicating with the server.",
  onRetry,
}) {
  return (
    <div className="adm-state-box" role="alert">
      <div className="adm-state-icon error">
        <FiAlertTriangle />
      </div>
      <h4 className="adm-state-title">{title}</h4>
      <p className="adm-state-desc">{message}</p>
      {onRetry && (
        <button type="button" className="adm-btn adm-btn-secondary" onClick={onRetry}>
          <FiRefreshCw /> Retry
        </button>
      )}
    </div>
  );
}
