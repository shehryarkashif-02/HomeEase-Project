// frontend/src/layouts/PublicLayout.jsx
import React from "react";
import Navbar from "../components/common/Navbar";

export default function PublicLayout({ children }) {
  return (
    <div className="public-layout-wrapper">
      <Navbar isPublicOverlay={true} />
      <main className="public-main-content">{children}</main>
    </div>
  );
}
