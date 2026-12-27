// frontend/src/components/admin/ui/ConfirmDialog.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiAlertTriangle, FiX } from "react-icons/fi";

export default function ConfirmDialog({
  open,
  title = "Confirm Action",
  description = "Are you sure you want to proceed?",
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  variant = "primary", // "primary" | "danger"
  requireReason = false,
  reasonLabel = "Reason",
  loading = false,
  onConfirm,
  onCancel,
}) {
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setReason("");
      setError("");
    }
  }, [open]);

  const handleConfirm = () => {
    if (requireReason && !reason.trim()) {
      setError(`Please provide a ${reasonLabel.toLowerCase()}.`);
      return;
    }
    onConfirm?.(reason.trim());
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onCancel}
        >
          <motion.div
            className="modal-content"
            style={{ maxWidth: "440px" }}
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                {variant === "danger" && (
                  <span className="adm-state-icon error" style={{ width: "34px", height: "34px", fontSize: "16px" }}>
                    <FiAlertTriangle />
                  </span>
                )}
                <h3 style={{ margin: 0, fontSize: "17px", fontWeight: 700 }}>{title}</h3>
              </div>
              <button
                type="button"
                className="adm-icon-btn"
                style={{ width: "30px", height: "30px" }}
                onClick={onCancel}
                aria-label="Close dialog"
              >
                <FiX />
              </button>
            </div>

            <p style={{ fontSize: "13.5px", color: "#475569", margin: "0 0 16px 0", lineHeight: 1.55 }}>
              {description}
            </p>

            {requireReason && (
              <div className="adm-field" style={{ marginBottom: "16px" }}>
                <label className="adm-field-label">{reasonLabel}</label>
                <textarea
                  rows={3}
                  className="adm-input"
                  placeholder={`Enter ${reasonLabel.toLowerCase()}...`}
                  value={reason}
                  onChange={(e) => {
                    setReason(e.target.value);
                    setError("");
                  }}
                />
                {error && <span className="adm-field-error">{error}</span>}
              </div>
            )}

            <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
              <button
                type="button"
                className="adm-btn adm-btn-secondary"
                onClick={onCancel}
                disabled={loading}
              >
                {cancelLabel}
              </button>
              <button
                type="button"
                className={`adm-btn ${variant === "danger" ? "adm-btn-danger" : "adm-btn-primary"}`}
                onClick={handleConfirm}
                disabled={loading}
              >
                {loading ? "Processing..." : confirmLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
