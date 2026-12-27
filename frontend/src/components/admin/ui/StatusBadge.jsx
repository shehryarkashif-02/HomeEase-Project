// frontend/src/components/admin/ui/StatusBadge.jsx
import React from "react";

const VARIANT_MAP = {
  active: "success",
  approved: "success",
  verified: "success",
  completed: "success",
  paid: "success",
  done: "success",
  present: "success",
  resolved: "success",
  available: "success",

  pending: "warning",
  in_progress: "warning",
  ending_soon: "warning",
  "ending soon": "warning",
  late: "warning",
  leave: "warning",
  on_booking: "warning",

  rejected: "danger",
  suspended: "danger",
  overdue: "danger",
  failed: "danger",
  cancelled: "danger",
  absent: "danger",
  expired: "danger",
  urgent: "danger",
  high: "danger",

  open: "info",
  info: "info",
  employer: "info",
  admin: "accent",
  provider: "accent",
  employee: "accent",

  ended: "neutral",
  inactive: "neutral",
  closed: "neutral",
  low: "neutral",
};

export default function StatusBadge({ status, label, variant }) {
  const normalized = String(status || "").toLowerCase().trim();
  const resolvedVariant = variant || VARIANT_MAP[normalized] || "neutral";
  const display = label || String(status || "Unknown").replace(/_/g, " ");

  return <span className={`adm-badge adm-badge-${resolvedVariant}`}>{display}</span>;
}
