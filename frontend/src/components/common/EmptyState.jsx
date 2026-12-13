// frontend/src/components/common/EmptyState.jsx
import React from "react";
import { FiInbox } from "react-icons/fi";

export default function EmptyState({ icon: Icon = FiInbox, title = "No records found", description = "There is currently no data available in this view.", actionText, onAction }) {
  return (
    <div style={styles.container}>
      <div style={styles.iconCircle}>
        <Icon style={{ fontSize: "32px", color: "#00796b" }} />
      </div>
      <h3 style={styles.title}>{title}</h3>
      <p style={styles.description}>{description}</p>
      {actionText && onAction && (
        <button className="he-btn he-btn-primary" onClick={onAction} style={{ marginTop: "16px" }}>
          {actionText}
        </button>
      )}
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "60px 24px",
    textAlign: "center",
    background: "#ffffff",
    borderRadius: "20px",
    border: "1px dashed #cbd5e1",
    margin: "20px 0"
  },
  iconCircle: {
    width: "64px",
    height: "64px",
    borderRadius: "50%",
    background: "#e0f2f1",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "16px"
  },
  title: {
    fontSize: "18px",
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: "6px"
  },
  description: {
    fontSize: "14px",
    color: "#64748b",
    maxWidth: "400px"
  }
};
