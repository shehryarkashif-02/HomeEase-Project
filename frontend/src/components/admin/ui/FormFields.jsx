// frontend/src/components/admin/ui/FormFields.jsx
import React from "react";

export function FormField({ label, htmlFor, required, error, hint, children }) {
  return (
    <div className="adm-field">
      {label && (
        <label htmlFor={htmlFor} className="adm-field-label">
          {label} {required && <span style={{ color: "#dc2626" }}>*</span>}
        </label>
      )}
      {children}
      {hint && !error && (
        <span style={{ fontSize: "11.5px", color: "var(--adm-text-muted)" }}>{hint}</span>
      )}
      {error && <span className="adm-field-error">{error}</span>}
    </div>
  );
}

export function TextInput({ id, error, ...props }) {
  return (
    <input
      id={id}
      className="adm-input"
      style={error ? { borderColor: "#dc2626" } : undefined}
      {...props}
    />
  );
}

export function SelectInput({ id, options = [], error, ...props }) {
  return (
    <select
      id={id}
      className="adm-input"
      style={error ? { borderColor: "#dc2626" } : undefined}
      {...props}
    >
      {options.map((opt) =>
        typeof opt === "string" ? (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ) : (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        )
      )}
    </select>
  );
}

export function TextAreaInput({ id, error, rows = 3, ...props }) {
  return (
    <textarea
      id={id}
      rows={rows}
      className="adm-input"
      style={error ? { borderColor: "#dc2626", resize: "vertical" } : { resize: "vertical" }}
      {...props}
    />
  );
}
