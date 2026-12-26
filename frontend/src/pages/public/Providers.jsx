// frontend/src/pages/public/Providers.jsx
import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { initialProviders } from "../../data/mockData";
import Footer from "../../components/common/Footer";
import EmptyState from "../../components/common/EmptyState";
import providersHeroImg from "../../assets/images/providers-hero.jpg";
import servicesHeroImg from "../../assets/images/services_hero.jpg";
import {
  FiSearch,
  FiMapPin,
  FiStar,
  FiCheckCircle,
  FiBriefcase,
  FiArrowRight,
  FiShield,
  FiClock,
  FiRefreshCw,
} from "react-icons/fi";
import "../../styles/services.css";

export default function Providers() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCity, setSelectedCity] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("rating");
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const filteredProviders = useMemo(() => {
    const list = initialProviders.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.locality.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCity = selectedCity === "All" || p.city === selectedCity;
      const matchesCategory =
        selectedCategory === "All" ||
        p.service.toLowerCase().includes(selectedCategory.toLowerCase());
      const matchesAvail = !onlyAvailable || p.status === "Available";
      return matchesSearch && matchesCity && matchesCategory && matchesAvail;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "price-low") return a.hourlyRate - b.hourlyRate;
      if (sortBy === "price-high") return b.hourlyRate - a.hourlyRate;
      return b.rating - a.rating;
    });
  }, [searchTerm, selectedCity, selectedCategory, sortBy, onlyAvailable]);

  const trustHighlights = [
    {
      icon: FiShield,
      title: "Verified CNIC Profiles",
      desc: "Every listed professional has passed identity and document verification before appearing here.",
    },
    {
      icon: FiClock,
      title: "Real-Time Availability",
      desc: "Check live availability and neighborhood coverage so you can schedule without delays.",
    },
    {
      icon: FiRefreshCw,
      title: "Hassle-Free Replacement",
      desc: "If your requirements change or a match isn't right, we arrange a swift replacement at no extra fee.",
    },
  ];

  return (
    <div className="services-page-wrapper">
      {/* Full-Bleed Photo Hero Banner */}
      <section className="services-hero-banner" style={{ minHeight: "310px" }}>
        <img src={providersHeroImg} alt="Verified Service Providers" className="services-hero-img" />
        <div className="services-hero-overlay" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="services-hero-content"
        >
          <h1>Browse Verified Service Providers</h1>
          <p>
            Connect directly with top-rated maids, home chefs, drivers, and security guards active across Islamabad &amp; Rawalpindi.
          </p>
        </motion.div>
      </section>

      {/* Filter Bar & Provider Directory */}
      <section className="services-main-section">
        <div className="container">
          <div style={styles.controlsBar}>
            <div style={styles.searchBox}>
              <FiSearch style={{ color: "#64748b", fontSize: "18px", flexShrink: 0 }} />
              <input
                type="text"
                placeholder="Search by name, service, or sector (e.g. F-7, Bahria Town)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={styles.searchInput}
              />
            </div>

            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              style={styles.selectInput}
            >
              <option value="All">All Cities</option>
              <option value="Islamabad">Islamabad</option>
              <option value="Rawalpindi">Rawalpindi</option>
            </select>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              style={styles.selectInput}
            >
              <option value="All">All Categories</option>
              <option value="Maid">Maid &amp; Cleaning</option>
              <option value="Chef">Chef &amp; Cooking</option>
              <option value="Driver">Driver</option>
              <option value="Security">Security Guard</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={styles.selectInput}
            >
              <option value="rating">Sort: Highest Rated</option>
              <option value="price-low">Sort: Rate (Low to High)</option>
              <option value="price-high">Sort: Rate (High to Low)</option>
            </select>
          </div>

          {/* Results Count & Availability Filter */}
          <div style={styles.resultsToolbar}>
            <p style={styles.resultsCount}>
              Showing <strong>{filteredProviders.length}</strong> verified{" "}
              {filteredProviders.length === 1 ? "provider" : "providers"}
            </p>
            <label style={styles.toggleLabel}>
              <input
                type="checkbox"
                checked={onlyAvailable}
                onChange={(e) => setOnlyAvailable(e.target.checked)}
                style={{ accentColor: "#00796b", width: "16px", height: "16px" }}
              />
              <span>Available Now Only</span>
            </label>
          </div>

          {filteredProviders.length === 0 ? (
            <EmptyState
              title="No providers match your search"
              description="Try adjusting your keywords, city filter, or service category."
              actionText="Reset Filters"
              onAction={() => {
                setSearchTerm("");
                setSelectedCity("All");
                setSelectedCategory("All");
                setOnlyAvailable(false);
              }}
            />
          ) : (
            <div style={styles.providerGrid}>
              {filteredProviders.map((provider, idx) => {
                const isAvailable = provider.status === "Available";
                return (
                  <motion.div
                    key={provider.id}
                    className="he-card-hover"
                    style={styles.pCard}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: idx * 0.04 }}
                  >
                    <div style={styles.pCardHeader}>
                      <img src={provider.avatar} alt={provider.name} style={styles.pAvatar} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={styles.pNameRow}>
                          <h3 style={styles.pName}>{provider.name}</h3>
                          {provider.verifiedCNIC && (
                            <FiCheckCircle
                              style={{ color: "#00796b", fontSize: "16px", flexShrink: 0 }}
                              title="CNIC Verified"
                            />
                          )}
                        </div>
                        <div style={styles.pBadgesRow}>
                          <span className="he-badge he-badge-primary">{provider.service}</span>
                          <span
                            className={`he-badge ${
                              isAvailable ? "he-badge-success" : "he-badge-warning"
                            }`}
                          >
                            {provider.status}
                          </span>
                        </div>
                      </div>
                    </div>

                    <p style={styles.pBio}>{provider.bio}</p>

                    <div style={styles.pMetaRow}>
                      <span style={styles.metaItem}>
                        <FiStar style={{ color: "#f59e0b", fill: "#f59e0b" }} />{" "}
                        <strong>{provider.rating}</strong> ({provider.reviewsCount})
                      </span>
                      <span style={styles.metaItem}>
                        <FiBriefcase style={{ color: "#00796b" }} /> {provider.experience}
                      </span>
                      <span style={styles.metaItem}>
                        <FiMapPin style={{ color: "#00796b" }} /> {provider.locality}, {provider.city}
                      </span>
                    </div>

                    <div style={styles.pCardFooter}>
                      <div>
                        <span style={{ fontSize: "12px", color: "#64748b", display: "block" }}>
                          Starting Rate
                        </span>
                        <strong style={{ fontSize: "18px", color: "#0f172a" }}>
                          Rs. {provider.hourlyRate.toLocaleString()} / hr
                        </strong>
                      </div>

                      <button
                        type="button"
                        className="he-service-card-btn"
                        onClick={() => navigate(`/services/${provider.serviceSlug}`)}
                      >
                        <span>Book Provider</span>
                        <FiArrowRight />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Why Hire Through HomeEase Trust Strip */}
      <section className="why-choose-section" style={{ borderTop: "1px solid #e2e8f0" }}>
        <div className="public-section-inner">
          <div className="section-header-center">
            <span className="section-eyebrow">VERIFIED DIRECTORY</span>
            <h2 className="section-heading-lg">Hire With Complete Confidence</h2>
            <p className="section-subtext">
              Every profile on HomeEase is backed by structured verification, attendance tracking, and dedicated support.
            </p>
          </div>

          <div className="testimonials-grid">
            {trustHighlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  className="why-feature-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -5 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                >
                  <div className="why-feature-icon">
                    <Icon />
                  </div>
                  <h3 className="why-feature-title">{item.title}</h3>
                  <p className="why-feature-desc">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Become a Verified Provider Banner */}
      <section
        className="cta-banner-section"
        style={{ backgroundImage: `url(${servicesHeroImg})` }}
      >
        <div className="cta-banner-overlay" />
        <motion.div
          className="cta-banner-content"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="cta-banner-title">Are You a Skilled Household Professional?</h2>
          <p className="cta-banner-desc">
            Join HomeEase as a verified maid, home chef, family driver, or security guard and get matched with trusted families across Islamabad &amp; Rawalpindi.
          </p>
          <div className="cta-banner-actions">
            <button
              type="button"
              className="hero-cta-primary"
              onClick={() => navigate("/signup")}
            >
              <span>Register as a Provider</span>
              <FiArrowRight />
            </button>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}

const styles = {
  controlsBar: {
    display: "flex",
    gap: "12px",
    marginBottom: "20px",
    flexWrap: "wrap",
    backgroundColor: "#ffffff",
    padding: "16px",
    borderRadius: "20px",
    border: "1px solid #e2e8f0",
    boxShadow: "0 8px 24px rgba(15, 23, 42, 0.05)",
  },
  searchBox: {
    flex: "2",
    minWidth: "240px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    backgroundColor: "#f8fafc",
    padding: "11px 16px",
    borderRadius: "14px",
    border: "1px solid #cbd5e1",
  },
  searchInput: {
    width: "100%",
    border: "none",
    outline: "none",
    fontSize: "14px",
    background: "transparent",
    color: "#0f172a",
  },
  selectInput: {
    flex: "1",
    minWidth: "155px",
    padding: "11px 14px",
    borderRadius: "14px",
    border: "1px solid #cbd5e1",
    backgroundColor: "#f8fafc",
    fontSize: "13.5px",
    outline: "none",
    fontWeight: "600",
    color: "#0f172a",
  },
  resultsToolbar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "12px",
    marginBottom: "28px",
    padding: "0 4px",
  },
  resultsCount: {
    fontSize: "14px",
    color: "#475569",
    margin: 0,
  },
  toggleLabel: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "14px",
    fontWeight: "600",
    color: "#0f172a",
    cursor: "pointer",
  },
  providerGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
    gap: "26px",
  },
  pCard: {
    padding: "26px",
    display: "flex",
    flexDirection: "column",
    borderRadius: "22px",
  },
  pCardHeader: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    marginBottom: "16px",
  },
  pAvatar: {
    width: "64px",
    height: "64px",
    borderRadius: "50%",
    objectFit: "cover",
    border: "2px solid #00796b",
    flexShrink: 0,
  },
  pNameRow: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    marginBottom: "6px",
  },
  pName: {
    fontSize: "18px",
    fontWeight: "700",
    color: "#0f172a",
    margin: 0,
  },
  pBadgesRow: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    flexWrap: "wrap",
  },
  pBio: {
    fontSize: "14px",
    color: "#475569",
    lineHeight: "1.6",
    marginBottom: "18px",
    flex: 1,
  },
  pMetaRow: {
    display: "flex",
    gap: "14px",
    flexWrap: "wrap",
    fontSize: "13px",
    color: "#475569",
    marginBottom: "20px",
    padding: "12px 14px",
    backgroundColor: "#f8fafc",
    borderRadius: "12px",
    border: "1px solid #e2e8f0",
  },
  metaItem: {
    display: "flex",
    alignItems: "center",
    gap: "5px",
  },
  pCardFooter: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    borderTop: "1px solid #e2e8f0",
    paddingTop: "16px",
    gap: "12px",
  },
};
