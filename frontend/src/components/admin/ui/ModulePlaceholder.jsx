// frontend/src/components/admin/ui/ModulePlaceholder.jsx
import React from "react";
import { FiLayers } from "react-icons/fi";

export default function ModulePlaceholder({ title, phase, description }) {
  return (
    <div>
      <div className="adm-page-header">
        <div>
          <h1 className="adm-page-title">{title}</h1>
          <p className="adm-page-subtitle">{description}</p>
        </div>
        <span className="adm-badge adm-badge-accent">Scheduled: {phase}</span>
      </div>

      <div className="adm-card">
        <div className="adm-state-box">
          <div className="adm-state-icon">
            <FiLayers />
          </div>
          <h4 className="adm-state-title">{title} Module Ready for {phase}</h4>
          <p className="adm-state-desc">
            The navigation route, RBAC permission gate, and AdminLayout shell are active. Full database-backed CRUD and workflows for this module will be implemented in {phase}.
          </p>
        </div>
      </div>
    </div>
  );
}
