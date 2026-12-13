// frontend/src/pages/public/Providers.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { initialProviders } from "../../data/mockData";
import Footer from "../../components/common/Footer";
import EmptyState from "../../components/common/EmptyState";
import { FiSearch, FiMapPin, FiStar, FiShield, FiCheckCircle, FiBriefcase, FiArrowRight } from "react-icons/fi";
import "../../styles/services.css";

export default function Providers() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCity, setSelectedCity] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProviders = initialProviders.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.locality.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCity = selectedCity === "All" || p.city === selectedCity;
    const matchesCategory = selectedCategory === "All" || p.service.toLowerCase().includes(selectedCategory.toLowerCase());
    return matchesSearch && matchesCity && matchesCategory;
  });

  return (
    <div className="services-page-wrapper">
      {/* Hero Banner */}
      <section className="services-hero-banner" style={{ height: "260px" }}>
        <div className="services-hero-overlay">
          <div className="services-hero-content">
            <span className="hero-pill"><FiShield style={{ verticalAlign: "middle" }} /> CNIC & Document Verified Staff</span>
            <h1>Browse Verified Service Providers</h1>
            <p>Directly connect with top-rated maids, chefs, drivers, and guards in your city.</p>
          </div>
        </div>
      </section>

      {/* Filter Bar & Marketplace */}
      <section className="services-main-section">
        <div className="container">
          {/* Controls Bar */}
          <div style={styles.controlsBar}>
            {/* Search Input */}
            <div style={styles.searchBox}>
              <FiSearch style={{ color: "#94a3b8", fontSize: "18px" }} />
              <input
                type="text"
                placeholder="Search provider by name, service, or area..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={styles.searchInput}
              />
            </div>

            {/* City Dropdown */}
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              style={styles.selectInput}
            >
              <option value="All">All Cities</option>
              <option value="Islamabad">Islamabad</option>
              <option value="Rawalpindi">Rawalpindi</option>
            </select>

            {/* Service Category Dropdown */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              style={styles.selectInput}
            >
              <option value="All">All Categories</option>
              <option value="Maid">Maid & Cleaning</option>
              <option value="Chef">Chef & Cooking</option>
              <option value="Driver">Driver</option>
              <option value="Security">Security Guard</option>
            </select>
          </div>

          {/* Provider Marketplace Cards */}
          {filteredProviders.length === 0 ? (
            <EmptyState
              title="No providers match your search"
              description="Try adjusting your keywords, city filter, or service category."
              actionText="Reset Filters"
              onAction={() => { setSearchTerm(""); setSelectedCity("All"); setSelectedCategory("All"); }}
            />
          ) : (
            <div style={styles.providerGrid}>
              {filteredProviders.map((provider) => (
                <motion.div
                  key={provider.id}
                  className="he-card-hover"
                  style={styles.pCard}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div style={styles.pCardHeader}>
                    <img src={provider.avatar} alt={provider.name} style={styles.pAvatar} />
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <h3 style={styles.pName}>{provider.name}</h3>
                        {provider.verifiedCNIC && (
                          <FiCheckCircle style={{ color: "#00796b", fontSize: "16px" }} title="CNIC Verified" />
                        )}
                      </div>
                      <span className="he-badge he-badge-primary" style={{ marginTop: "4px" }}>
                        {provider.service}
                      </span>
                    </div>
                  </div>

                  <p style={styles.pBio}>{provider.bio}</p>

                  <div style={styles.pMetaRow}>
                    <span style={styles.metaItem}>
                      <FiStar style={{ color: "#f59e0b", fill: "#f59e0b" }} /> <strong>{provider.rating}</strong> ({provider.reviewsCount})
                    </span>
                    <span style={styles.metaItem}>
                      <FiBriefcase style={{ color: "#00796b" }} /> {provider.experience} Exp.
                    </span>
                    <span style={styles.metaItem}>
                      <FiMapPin style={{ color: "#64748b" }} /> {provider.locality}, {provider.city}
                    </span>
                  </div>

                  <div style={styles.pCardFooter}>
                    <div>
                      <span style={{ fontSize: "12px", color: "#64748b", display: "block" }}>Hourly Rate</span>
                      <strong style={{ fontSize: "18px", color: "#00796b" }}>Rs. {provider.hourlyRate} / hr</strong>
                    </div>

                    <button
                      className="he-btn he-btn-primary"
                      onClick={() => navigate(`/services/${provider.serviceSlug}`)}
                    >
                      Book Provider <FiArrowRight />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

const styles = {
  controlsBar: {
    display: "flex",
    gap: "16px",
    marginBottom: "36px",
    flexWrap: "wrap"
  },
  searchBox: {
    flex: "2",
    minWidth: "280px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    backgroundColor: "#ffffff",
    padding: "10px 18px",
    borderRadius: "30px",
    border: "1px solid #cbd5e1",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.04)"
  },
  searchInput: {
    width: "100%",
    border: "none",
    outline: "none",
    fontSize: "14px"
  },
  selectInput: {
    flex: "1",
    minWidth: "160px",
    padding: "10px 18px",
    borderRadius: "30px",
    border: "1px solid #cbd5e1",
    backgroundColor: "#ffffff",
    fontSize: "14px",
    outline: "none",
    fontWeight: "500"
  },
  providerGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
    gap: "28px"
  },
  pCard: {
    padding: "24px",
    display: "flex",
    flexDirection: "column"
  },
  pCardHeader: {
    display: "flex",
    gap: "16px",
    marginBottom: "16px"
  },
  pAvatar: {
    width: "64px",
    height: "64px",
    borderRadius: "50%",
    objectFit: "cover",
    border: "2px solid #00796b"
  },
  pName: {
    fontSize: "18px",
    fontWeight: "700",
    color: "#0f172a"
  },
  pBio: {
    fontSize: "14px",
    color: "#64748b",
    lineHeight: "1.5",
    marginBottom: "18px",
    flex: 1
  },
  pMetaRow: {
    display: "flex",
    gap: "16px",
    flexWrap: "wrap",
    fontSize: "13px",
    color: "#475569",
    marginBottom: "20px",
    padding: "12px",
    backgroundColor: "#f8fafc",
    borderRadius: "12px"
  },
  metaItem: {
    display: "flex",
    alignItems: "center",
    gap: "4px"
  },
  pCardFooter: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    borderTop: "1px solid #e2e8f0",
    paddingTop: "16px"
  }
};
