// frontend/src/components/common/LoadingSkeleton.jsx
import React from "react";

export default function LoadingSkeleton({ height = "200px", borderRadius = "16px", count = 1 }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px", width: "100%" }}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="skeleton-box" style={{ height, borderRadius, width: "100%" }}></div>
      ))}
    </div>
  );
}
